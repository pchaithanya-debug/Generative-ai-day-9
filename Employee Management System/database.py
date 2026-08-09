import os
import sqlite3
from contextlib import contextmanager

DB_NAME = os.environ.get("EMPLOYEES_DB", "employees.db")


def get_connection():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn


@contextmanager
def db():
    conn = get_connection()
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def create_table():
    with db() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS employees (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                phone TEXT,
                department TEXT,
                position TEXT,
                salary REAL
            )
            """
        )


def add_employee(name, email, phone, department, position, salary):
    with db() as conn:
        conn.execute(
            """
            INSERT INTO employees (name, email, phone, department, position, salary)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (name, email, phone, department, position, salary),
        )


def get_all_employees():
    with db() as conn:
        return conn.execute(
            "SELECT * FROM employees ORDER BY id"
        ).fetchall()


def get_employee(employee_id):
    with db() as conn:
        return conn.execute(
            "SELECT * FROM employees WHERE id = ?", (employee_id,)
        ).fetchone()


def update_employee(employee_id, name, email, phone, department, position, salary):
    with db() as conn:
        conn.execute(
            """
            UPDATE employees
            SET name = ?, email = ?, phone = ?, department = ?, position = ?, salary = ?
            WHERE id = ?
            """,
            (name, email, phone, department, position, salary, employee_id),
        )


def delete_employee(employee_id):
    with db() as conn:
        conn.execute("DELETE FROM employees WHERE id = ?", (employee_id,))
