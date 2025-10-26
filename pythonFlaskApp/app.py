from flask import Flask, render_template, request, redirect, url_for, session, flash
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from sqlalchemy import or_
import random, string

app = Flask(__name__)
app.secret_key = "mysecretkey"
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///users.db"
db = SQLAlchemy(app)

# ----------------- MODELS -----------------
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    profile = db.relationship('UserProfile', backref='user', uselist=False)

class UserProfile(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_code = db.Column(db.String(6), unique=True, nullable=False)
    first_name = db.Column(db.String(50))
    last_name = db.Column(db.String(50))
    gender = db.Column(db.String(10))
    company = db.Column(db.String(100))
    street_address1 = db.Column(db.String(100))
    street_address2 = db.Column(db.String(100))
    street_address3 = db.Column(db.String(100))
    city = db.Column(db.String(50))
    state = db.Column(db.String(50))
    zip_code = db.Column(db.String(20))
    country = db.Column(db.String(50))
    phone_number = db.Column(db.String(20))
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)

# ----------------- HELPERS -----------------
def generate_unique_code():
    while True:
        code = ''.join(random.choices(string.digits, k=6))
        if not UserProfile.query.filter_by(user_code=code).first():
            return code

def logged_in():
    return 'user_id' in session

# ----------------- ROUTES -----------------
@app.route('/')
def home():
    return render_template('home.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    if logged_in():
        return redirect(url_for('user_page'))
    if request.method == 'POST':
        email = request.form['email'].strip().lower()
        password = request.form['password']
        confirm_password = request.form['confirm_password']

        if User.query.filter_by(email=email).first():
            flash("Email already registered", "danger")
            return redirect(url_for('register'))
        if password != confirm_password:
            flash("Passwords do not match", "danger")
            return redirect(url_for('register'))

        hashed_password = generate_password_hash(password)
        new_user = User(email=email, password=hashed_password)
        db.session.add(new_user)
        db.session.commit()
        flash("Registration successful! Please login.", "success")
        return redirect(url_for('login'))
    return render_template('register.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if logged_in():
        return redirect(url_for('user_page'))
    if request.method == 'POST':
        email = request.form['email'].strip().lower()
        password = request.form['password']
        user = User.query.filter_by(email=email).first()

        if user and check_password_hash(user.password, password):
            session['user_id'] = user.id
            flash("Login successful!", "success")
            return redirect(url_for('user_page'))
        else:
            flash("Invalid credentials", "danger")
    return render_template('login.html')

@app.route('/logout')
def logout():
    session.pop('user_id', None)
    flash("Logged out successfully", "info")
    return redirect(url_for('home'))

@app.route('/user_page')
def user_page():
    if not logged_in():
        return redirect(url_for('login'))
    return render_template('user_page.html')

@app.route('/add_user', methods=['GET', 'POST'])
def add_user():
    if not logged_in():
        return redirect(url_for('login'))
    if request.method == 'POST':
        user_code = generate_unique_code()
        profile = UserProfile(
            user_code=user_code,
            first_name=request.form['first_name'],
            last_name=request.form['last_name'],
            gender=request.form['gender'],
            company=request.form['company'],
            street_address1=request.form['street_address1'],
            street_address2=request.form['street_address2'],
            street_address3=request.form['street_address3'],
            city=request.form['city'],
            state=request.form['state'],
            zip_code=request.form['zip_code'],
            country=request.form['country'],
            phone_number=request.form['phone_number'],
            user_id=session['user_id']
        )
        db.session.add(profile)
        db.session.commit()
        flash(f"User added successfully! Unique Code: {user_code}", "success")
        return redirect(url_for('list_users'))
    return render_template('add_user.html')

@app.route('/list_users')
def list_users():
    if not logged_in():
        return redirect(url_for('login'))

    page = request.args.get('page', 1, type=int)
    search = request.args.get('search', '', type=str)

    query = UserProfile.query
    if search:
        search_term = f"%{search}%"
        query = query.filter(or_(
            UserProfile.first_name.ilike(search_term),
            UserProfile.last_name.ilike(search_term)
        ))

    per_page = 5
    pagination = query.order_by(UserProfile.first_name.asc()).paginate(page=page, per_page=per_page, error_out=False)
    users = pagination.items
    return render_template('users_list.html', users=users, pagination=pagination, search=search)

@app.route('/edit_user/<string:user_code>', methods=['GET', 'POST'])
def edit_user(user_code):
    if not logged_in():
        return redirect(url_for('login'))

    user_profile = UserProfile.query.filter_by(user_code=user_code).first()
    if not user_profile:
        flash("User not found", "danger")
        return redirect(url_for('list_users'))

    if request.method == 'POST':
        user_profile.first_name = request.form['first_name']
        user_profile.last_name = request.form['last_name']
        user_profile.gender = request.form['gender']
        user_profile.company = request.form['company']
        user_profile.street_address1 = request.form['street_address1']
        user_profile.street_address2 = request.form['street_address2']
        user_profile.street_address3 = request.form['street_address3']
        user_profile.city = request.form['city']
        user_profile.state = request.form['state']
        user_profile.zip_code = request.form['zip_code']
        user_profile.country = request.form['country']
        user_profile.phone_number = request.form['phone_number']
        db.session.commit()
        flash("User updated successfully!", "success")
        return redirect(url_for('list_users'))

    return render_template('edit_user.html', user=user_profile)

@app.route('/delete_user/<string:user_code>')
def delete_user(user_code):
    if not logged_in():
        return redirect(url_for('login'))

    user_profile = UserProfile.query.filter_by(user_code=user_code).first()
    if user_profile:
        db.session.delete(user_profile)
        db.session.commit()
        flash("User deleted successfully!", "success")
    else:
        flash("User not found", "danger")
    return redirect(url_for('list_users'))

# ----------------- MAIN -----------------
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, port=5050)
