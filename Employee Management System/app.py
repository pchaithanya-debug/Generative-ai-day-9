import sqlite3

from flask import Flask, flash, redirect, render_template, request, url_for

import database

app = Flask(__name__)
app.secret_key = "dev-secret-key"

database.create_table()

FIELDS = ["name", "email", "phone", "department", "position", "salary"]


def _get_form_data():
    data = {}
    for field in FIELDS:
        value = request.form.get(field, "").strip()
        if field == "salary" and value:
            value = float(value)
        data[field] = value or None
    return data


@app.route("/")
def index():
    employees = database.get_all_employees()
    return render_template("index.html", employees=employees)


@app.route("/add", methods=["GET", "POST"])
def add():
    if request.method == "POST":
        data = _get_form_data()
        if not data["name"] or not data["email"]:
            flash("Name and Email are required.", "error")
            return render_template("add.html", employee=data)
        try:
            database.add_employee(
                data["name"], data["email"], data["phone"],
                data["department"], data["position"], data["salary"],
            )
            flash("Employee added successfully.", "success")
            return redirect(url_for("index"))
        except sqlite3.IntegrityError:
            flash("An employee with that email already exists.", "error")
            return render_template("add.html", employee=data)
    return render_template("add.html", employee={})


@app.route("/edit/<int:employee_id>", methods=["GET", "POST"])
def edit(employee_id):
    emp = database.get_employee(employee_id)
    if emp is None:
        flash("Employee not found.", "error")
        return redirect(url_for("index"))

    if request.method == "POST":
        data = _get_form_data()
        if not data["name"] or not data["email"]:
            flash("Name and Email are required.", "error")
            return render_template("edit.html", employee={**dict(emp), **data})
        try:
            database.update_employee(
                employee_id, data["name"], data["email"], data["phone"],
                data["department"], data["position"], data["salary"],
            )
            flash("Employee updated successfully.", "success")
            return redirect(url_for("index"))
        except sqlite3.IntegrityError:
            flash("An employee with that email already exists.", "error")
            return render_template("edit.html", employee={**dict(emp), **data})
    return render_template("edit.html", employee=dict(emp))


@app.route("/delete/<int:employee_id>", methods=["POST"])
def delete(employee_id):
    emp = database.get_employee(employee_id)
    if emp is None:
        flash("Employee not found.", "error")
    else:
        database.delete_employee(employee_id)
        flash("Employee deleted successfully.", "success")
    return redirect(url_for("index"))


if __name__ == "__main__":
    app.run(debug=True)
