import sqlite3

import database


def print_header(title):
    print("\n" + "=" * 50)
    print(title.center(50))
    print("=" * 50)


def print_employee(emp):
    print(f"  ID:        {emp['id']}")
    print(f"  Name:      {emp['name']}")
    print(f"  Email:     {emp['email']}")
    print(f"  Phone:     {emp['phone'] or '-'}")
    print(f"  Department:{emp['department'] or '-'}")
    print(f"  Position:  {emp['position'] or '-'}")
    print(f"  Salary:    ${emp['salary']:,.2f}")
    print("-" * 50)


def add_employee():
    print_header("ADD EMPLOYEE")
    name = input("Name: ").strip()
    email = input("Email: ").strip()
    phone = input("Phone (optional): ").strip()
    department = input("Department (optional): ").strip()
    position = input("Position (optional): ").strip()
    salary = _input_salary()

    if not name or not email:
        print("Name and Email are required.")
        return

    try:
        database.add_employee(name, email, phone, department, position, salary)
        print(f"Employee '{name}' added successfully.")
    except sqlite3.IntegrityError:
        print(f"Error: An employee with email '{email}' already exists.")


def view_employees():
    employees = database.get_all_employees()
    print_header("EMPLOYEES")
    if not employees:
        print("No employees found.")
        return

    print(f"{'ID':<4}{'Name':<25}{'Department':<15}{'Position':<20}{'Salary':>12}")
    print("-" * 76)
    for emp in employees:
        print(
            f"{emp['id']:<4}{emp['name']:<25}{emp['department'] or '-':<15}"
            f"{emp['position'] or '-':<20}{emp['salary'] or 0:>12,.2f}"
        )


def update_employee():
    print_header("UPDATE EMPLOYEE")
    employee_id = _input_id()
    if employee_id is None:
        return

    emp = database.get_employee(employee_id)
    if emp is None:
        print(f"No employee found with ID {employee_id}.")
        return

    print("Current details:")
    print_employee(emp)

    name = input(f"Name [{emp['name']}]: ").strip() or emp["name"]
    email = input(f"Email [{emp['email']}]: ").strip() or emp["email"]
    phone = input(f"Phone [{emp['phone'] or '-'}]: ").strip() or emp["phone"]
    department = (
        input(f"Department [{emp['department'] or '-'}]: ").strip()
        or emp["department"]
    )
    position = input(f"Position [{emp['position'] or '-'}]: ").strip() or emp["position"]
    salary = input(f"Salary [{emp['salary']:,.2f}]: ").strip()
    salary = float(salary) if salary else emp["salary"]

    try:
        database.update_employee(
            employee_id, name, email, phone, department, position, salary
        )
        print(f"Employee ID {employee_id} updated successfully.")
    except sqlite3.IntegrityError:
        print(f"Error: An employee with email '{email}' already exists.")


def delete_employee():
    print_header("DELETE EMPLOYEE")
    employee_id = _input_id()
    if employee_id is None:
        return

    emp = database.get_employee(employee_id)
    if emp is None:
        print(f"No employee found with ID {employee_id}.")
        return

    print_employee(emp)
    confirm = input(f"Delete employee '{emp['name']}'? (y/N): ").strip().lower()
    if confirm == "y":
        database.delete_employee(employee_id)
        print(f"Employee ID {employee_id} deleted successfully.")
    else:
        print("Deletion cancelled.")


def _input_id():
    raw = input("Employee ID: ").strip()
    if not raw.isdigit():
        print("Invalid ID.")
        return None
    return int(raw)


def _input_salary():
    while True:
        raw = input("Salary: ").strip()
        try:
            salary = float(raw)
            if salary < 0:
                raise ValueError
            return salary
        except ValueError:
            print("Invalid salary. Enter a positive number.")


def main():
    database.create_table()
    while True:
        print("\n=== EMPLOYEE MANAGEMENT SYSTEM ===")
        print("1. Add Employee")
        print("2. View All Employees")
        print("3. Update Employee")
        print("4. Delete Employee")
        print("5. Exit")
        choice = input("Select an option (1-5): ").strip()

        if choice == "1":
            add_employee()
        elif choice == "2":
            view_employees()
        elif choice == "3":
            update_employee()
        elif choice == "4":
            delete_employee()
        elif choice == "5":
            print("Goodbye!")
            break
        else:
            print("Invalid option. Please try again.")


if __name__ == "__main__":
    main()
