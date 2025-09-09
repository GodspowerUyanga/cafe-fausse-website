import logging
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime
import random, json, sys

# ---------------- Logging Setup ----------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.StreamHandler(sys.stdout),  # log to console
        logging.FileHandler("app.log")      # also log to file
    ]
)
logger = logging.getLogger(__name__)

# ---------------- App & Config ----------------
app = Flask(__name__)
CORS(app)

# Load DB credentials from config.json
try:
    with open("config.json") as f:
        config = json.load(f)
    logger.info("Loaded database configuration successfully.")
except Exception as e:
    logger.error(f"Failed to load config.json: {e}")
    sys.exit(1)

app.config['SQLALCHEMY_DATABASE_URI'] = (
    f"postgresql://{config['DB_USER']}:{config['DB_PASSWORD']}@"
    f"{config['DB_HOST']}:{config['DB_PORT']}/{config['DB_NAME']}"
)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ---------------- Models ----------------
class Customer(db.Model):
    __tablename__ = 'customers'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    phone = db.Column(db.String(20))
    newsletter_signup = db.Column(db.Boolean, default=False)

    reservations = db.relationship("Reservation", back_populates="customer")

class Reservation(db.Model):
    __tablename__ = 'reservations'
    id = db.Column(db.Integer, primary_key=True)
    customer_id = db.Column(db.Integer, db.ForeignKey('customers.id'), nullable=False)
    time_slot = db.Column(db.DateTime, nullable=False)
    table_number = db.Column(db.Integer, nullable=False)
    guests = db.Column(db.Integer, nullable=False)

    customer = db.relationship("Customer", back_populates="reservations")

# ---------------- Helpers ----------------
def get_or_create_customer(name, email, phone=None, newsletter=False):
    customer = Customer.query.filter_by(email=email).first()
    if customer:
        if phone and customer.phone != phone:
            customer.phone = phone
        if newsletter and not customer.newsletter_signup:
            customer.newsletter_signup = True
        db.session.commit()
        logger.info(f"Updated existing customer: {email}")
        return customer
    new_customer = Customer(name=name, email=email, phone=phone, newsletter_signup=newsletter)
    db.session.add(new_customer)
    db.session.commit()
    logger.info(f"Created new customer: {email}")
    return new_customer

@app.route("/")
def home():
    logger.info("Home route accessed.")
    return jsonify({"message": "Welcome to Cafe Fausse API!"})

# ---------------- Newsletter Routes ----------------
@app.route('/newsletter', methods=['POST'])
def subscribe_newsletter():
    data = request.json or {}
    name, email = data.get('name'), data.get('email')
    if not name or not email:
        return jsonify({'error': 'Name and email required'}), 400
    get_or_create_customer(name, email, newsletter=True)
    logger.info(f"Newsletter signup: {email}")
    return jsonify({'message': 'Signed up successfully!'})

@app.route('/newsletter', methods=['GET'])
def get_subscribers():
    subscribers = Customer.query.filter_by(newsletter_signup=True).all()
    logger.info("Fetched newsletter subscribers list.")
    return jsonify([{'name': s.name, 'email': s.email} for s in subscribers])

@app.route('/newsletter', methods=['DELETE'])
def unsubscribe_newsletter():
    data = request.json or {}
    email = data.get('email')
    if not email:
        return jsonify({'error': 'Email required'}), 400
    customer = Customer.query.filter_by(email=email).first()
    if customer:
        customer.newsletter_signup = False
        db.session.commit()
        logger.info(f"Unsubscribed from newsletter: {email}")
        return jsonify({'message': f'Unsubscribed {email}'})
    logger.warning(f"Unsubscribe attempt failed - customer not found: {email}")
    return jsonify({'error': 'Customer not found'}), 404

# ---------------- Reservation Routes ----------------
@app.route('/reservations', methods=['POST'])
def create_reservation():
    data = request.json or {}
    name, email, phone = data.get('name'), data.get('email'), data.get('phone')
    guests, time_slot_str = data.get('guests'), data.get('timeSlot')

    if not all([name, email, guests, time_slot_str]):
        return jsonify({'error': 'Missing required fields'}), 400

    try:
        time_slot = datetime.fromisoformat(time_slot_str)
    except ValueError:
        return jsonify({'error': 'Invalid time slot format'}), 400

    customer = get_or_create_customer(name, email, phone)
    used_tables = [r.table_number for r in Reservation.query.filter_by(time_slot=time_slot).all()]
    available_tables = [t for t in range(1, 31) if t not in used_tables]
    if not available_tables:
        logger.warning(f"Reservation failed: Fully booked at {time_slot}")
        return jsonify({'error': 'Time slot fully booked'}), 400

    table_number = random.choice(available_tables)
    new_res = Reservation(
        customer_id=customer.id,
        time_slot=time_slot,
        table_number=table_number,
        guests=int(guests)
    )
    db.session.add(new_res)
    db.session.commit()
    logger.info(f"Reservation created: Customer {email}, Table {table_number}, Time {time_slot}")
    return jsonify({'message': f'Reservation confirmed for table {table_number}'})

@app.route('/reservations', methods=['GET'])
def get_reservations():
    reservations = Reservation.query.all()
    logger.info("Fetched reservations list.")
    return jsonify([{
        'id': r.id,
        'name': r.customer.name,
        'email': r.customer.email,
        'time_slot': r.time_slot.isoformat(),
        'table_number': r.table_number,
        'guests': r.guests
    } for r in reservations])

@app.route('/reservations', methods=['DELETE'])
def cancel_reservation():
    data = request.json or {}
    res_id = data.get('id')
    if not res_id:
        return jsonify({'error': 'ID required'}), 400
    reservation = Reservation.query.get(res_id)
    if reservation:
        db.session.delete(reservation)
        db.session.commit()
        logger.info(f"Reservation canceled: ID {res_id}")
        return jsonify({'message': f'Reservation {res_id} canceled'})
    logger.warning(f"Cancel attempt failed - reservation not found: ID {res_id}")
    return jsonify({'error': 'Reservation not found'}), 404

# ---------------- Main ----------------
if __name__ == '__main__':
    try:
        with app.app_context():
            db.create_all()
        logger.info("Successfully connected to PostgreSQL and ensured tables exist.")
    except Exception as e:
        logger.error(f"Database connection failed: {e}")
        sys.exit(1)

    logger.info("Starting Flask server at http://127.0.0.1:5000")
    app.run(debug=True)
