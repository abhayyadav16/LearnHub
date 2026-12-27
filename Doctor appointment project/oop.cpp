#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <cctype>
#include <cstdlib>
using namespace std;

// ===== ABSTRACT BASE CLASS =====
class Doctor {
protected:
    int doctorId;
    string name, startTime, endTime;
    bool onDuty = true;
public:
    Doctor(int id, string n, string start, string end) : doctorId(id), name(n), startTime(start), endTime(end) {}
    virtual string getSpecialization() = 0;
    virtual void display() {
        cout << "\nDoctor ID: " << doctorId << "\nName: " << name
             << "\nSpecialization: " << getSpecialization()
             << "\nWorking Hours: " << startTime << " - " << endTime
             << "\nDuty Status: " << (onDuty ? "On Duty" : "Off Duty")
             << "\nCase Types: Normal and Severe\n";
    }
    int getId() { return doctorId; }
    string getName() { return name; }
    string getStartTime() { return startTime; }
    string getEndTime() { return endTime; }
    bool isOnDuty() { return onDuty; }
    void setDuty(bool status) { onDuty = status; }
    virtual ~Doctor() {}
};

// ===== SPECIALIST DOCTORS (times must be 24-hour HH:MM) =====
class GeneralPhysician : public Doctor {
public:
    GeneralPhysician(int id, string n) : Doctor(id, n, "09:00", "13:00") {}
    string getSpecialization() override { return "General Physician"; }
};
class Cardiologist : public Doctor {
public:
    Cardiologist(int id, string n) : Doctor(id, n, "10:00", "14:00") {}
    string getSpecialization() override { return "Cardiologist"; }
};
class OrthopedicSurgeon : public Doctor {
public:
    OrthopedicSurgeon(int id, string n) : Doctor(id, n, "14:00", "18:00") {}
    string getSpecialization() override { return "Orthopedic Surgeon"; }
};
class Neurologist : public Doctor {
public:
    Neurologist(int id, string n) : Doctor(id, n, "15:00", "19:00") {}
    string getSpecialization() override { return "Neurologist"; }
};

// ===== PATIENT =====
class Patient {
    int patientId, age;
    string name, problem;
public:
    Patient(int id, string n, int a, string p) : patientId(id), age(a), name(n), problem(p) {}
    int getId() { return patientId; }
    string getName() { return name; }
    string getProblem() { return problem; }
    void display() {
        cout << "\nPatient ID: " << patientId << "\nName: " << name
             << "\nAge: " << age << "\nProblem: " << problem;
    }
};

// ===== APPOINTMENT =====
class Appointment {
    int appointmentId;
    Patient patient;
    int doctorId;
    string doctorName, specialization, caseType, date, time;
public:
    Appointment(int id, Patient p, int dId, string dName, string spec, string type, string dt, string tm)
        : appointmentId(id), patient(p), doctorId(dId), doctorName(dName),
          specialization(spec), caseType(type), date(dt), time(tm) {}
    int getAppointmentId() { return appointmentId; }
    int getDoctorId() { return doctorId; }
    string getDate() { return date; }
    string getTime() { return time; }
    void display() {
        cout << "\n------------------------------\nAppointment ID: " << appointmentId;
        patient.display();
        cout << "\nDoctor: " << doctorName << "\nSpecialization: " << specialization
             << "\nCase Category: " << caseType << "\nAppointment Date: " << date
             << "\nAppointment Time: " << time << "\n------------------------------\n";
    }
};

// ===== HOSPITAL =====
class Hospital {
    vector<Doctor*> doctors;
    vector<Appointment> appointments;
    int nextPatientId = 1, nextAppointmentId = 1;

    int timeToMinutes(string t) { return stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3, 2)); }

    // Changes 9:30 into 09:30 so both ways of typing work
    string fixTime(string t) {
        if (t.length() == 4) return "0" + t;
        return t;
    }
    // Time must look like HH:MM
    bool validTime(string t) {
        if (t.length() != 5 || t[2] != ':') return false;
        if (!isdigit(t[0]) || !isdigit(t[1]) || !isdigit(t[3]) || !isdigit(t[4])) return false;
        return stoi(t.substr(0, 2)) <= 23 && stoi(t.substr(3, 2)) <= 59;
    }
    // Date must look like DD-MM-YYYY
    bool validDate(string d) {
        if (d.length() != 10 || d[2] != '-' || d[5] != '-') return false;
        for (int i = 0; i < 10; i++)
            if (i != 2 && i != 5 && !isdigit(d[i])) return false;
        int day = stoi(d.substr(0, 2)), month = stoi(d.substr(3, 2)), year = stoi(d.substr(6, 4));
        return day >= 1 && day <= 31 && month >= 1 && month <= 12 && year >= 2026;
    }
    Doctor* findDoctor(int id) {
        for (Doctor* d : doctors) if (d->getId() == id) return d;
        return nullptr;
    }
    // Each appointment takes 30 minutes
    bool withinWorkingHours(Doctor* d, string time) {
        int start = timeToMinutes(time);
        return start >= timeToMinutes(d->getStartTime()) && start + 30 <= timeToMinutes(d->getEndTime());
    }
    bool isSlotFree(Doctor* d, string date, string time) {
        if (!d->isOnDuty() || !withinWorkingHours(d, time)) return false;
        for (Appointment &a : appointments)
            if (a.getDoctorId() == d->getId() && a.getDate() == date &&
                abs(timeToMinutes(time) - timeToMinutes(a.getTime())) < 30) return false;
        return true;
    }
    Doctor* assignDoctor(string problem) {
        transform(problem.begin(), problem.end(), problem.begin(), [](unsigned char c) { return tolower(c); });
        // True if the problem contains the given word
        auto has = [&](string word) { return problem.find(word) != string::npos; };
        if (has("heart") || has("chest") || has("blood pressure")) return findDoctor(102);
        if (has("bone") || has("fracture") || has("joint") || has("injury")) return findDoctor(103);
        if (has("headache") || has("migraine") || has("brain") || has("nerve") || has("seizure"))
            return findDoctor(104);
        return findDoctor(101);
    }

public:
    Hospital() {
        doctors = { new GeneralPhysician(101, "Dr. Sharma"), new Cardiologist(102, "Dr. Verma"),
                    new OrthopedicSurgeon(103, "Dr. Patel"), new Neurologist(104, "Dr. Singh") };
    }
    ~Hospital() { for (Doctor* d : doctors) delete d; }

    void showDoctors() {
        cout << "\n===== CITY CARE HOSPITAL DOCTORS =====\n";
        for (Doctor* d : doctors) { d->display(); cout << endl; }
    }

    void checkAvailability() {
        string date, time;
        cout << "\nEnter Date (DD-MM-YYYY): "; cin >> date;
        cout << "Enter Time (HH:MM): "; cin >> time;
        time = fixTime(time);
        if (!validDate(date) || !validTime(time)) { cout << "\nInvalid date or time format!\n"; return; }
        cout << "\n===== DOCTOR AVAILABILITY =====\n";
        for (Doctor* d : doctors) {
            cout << "\n" << d->getName() << " (" << d->getSpecialization() << ")\nStatus: ";
            if (!d->isOnDuty()) cout << "Off Duty";
            else if (!withinWorkingHours(d, time)) cout << "Outside Working Hours";
            else if (isSlotFree(d, date, time)) cout << "Available";
            else cout << "Busy";
            cout << endl;
        }
    }

    void bookAppointment() {
        string name, problem, date, time;
        int age, choice;
        cout << "\n===== PATIENT REGISTRATION =====\nEnter Patient Name: "; getline(cin >> ws, name);
        cout << "Enter Age: "; cin >> age;
        if (age <= 0 || age > 120) { cout << "\nInvalid age!\n"; return; }
        cout << "Enter Patient Problem: "; getline(cin >> ws, problem);
        if (problem.empty()) { cout << "\nProblem cannot be empty!\n"; return; }
        cout << "\nSelect Patient Category:\n1. Normal Case\n2. Severe Case\nEnter Choice: "; cin >> choice;
        if (choice != 1 && choice != 2) { cout << "\nInvalid category!\n"; return; }
        string caseType = choice == 1 ? "Normal" : "Severe";
        if (choice == 2)
            cout << "\n*** EMERGENCY WARNING ***\nSevere symptoms need immediate medical assessment."
                 << "\nDo not wait for a routine appointment.\nPlease visit emergency care or contact local"
                 << "\nemergency services when necessary.\n";

        Doctor* doc = assignDoctor(problem);
        cout << "\n===== AUTOMATIC DOCTOR ASSIGNMENT =====\nSuggested Doctor: " << doc->getName()
             << "\nSpecialization: " << doc->getSpecialization()
             << "\nWorking Hours: " << doc->getStartTime() << " - " << doc->getEndTime()
             << "\nCase Category: " << caseType << endl;
        cout << "\nEnter Appointment Date (DD-MM-YYYY): "; cin >> date;
        cout << "Enter Appointment Time (HH:MM): "; cin >> time;
        time = fixTime(time);

        if (!validDate(date) || !validTime(time)) { cout << "\nInvalid date or time format!\n"; return; }
        if (!doc->isOnDuty()) { cout << "\nSuggested doctor is currently off duty!\n"; return; }
        if (!withinWorkingHours(doc, time)) { cout << "\nAppointment is outside doctor's working hours!\n"; return; }
        if (!isSlotFree(doc, date, time)) {
            cout << "\nSorry! Doctor is busy at this time.\nPlease select another time slot.\n";
            return;
        }
        Patient p(nextPatientId++, name, age, problem);
        appointments.push_back(Appointment(nextAppointmentId++, p, doc->getId(), doc->getName(),
                                           doc->getSpecialization(), caseType, date, time));
        cout << "\n================================\n APPOINTMENT BOOKED SUCCESSFULLY"
             << "\n================================\nPatient ID: " << p.getId()
             << "\nAppointment ID: " << nextAppointmentId - 1 << "\nDoctor: " << doc->getName()
             << "\nDate: " << date << "\nTime: " << time << "\n================================\n";
    }

    void showAppointments() {
        if (appointments.empty()) { cout << "\nNo Appointments Found!\n"; return; }
        cout << "\n===== ALL APPOINTMENTS =====";
        for (Appointment &a : appointments) a.display();
    }

    void cancelAppointment() {
        int id;
        cout << "\nEnter Appointment ID to cancel: "; cin >> id;
        for (auto it = appointments.begin(); it != appointments.end(); ++it)
            if (it->getAppointmentId() == id) {
                appointments.erase(it);
                cout << "\nAppointment Cancelled Successfully!\nDoctor's time slot is now free again.\n";
                return;
            }
        cout << "\nAppointment Not Found!\n";
    }

    void updateDoctorStatus() {
        int id, choice;
        showDoctors();
        cout << "\nEnter Doctor ID: "; cin >> id;
        Doctor* d = findDoctor(id);
        if (!d) { cout << "\nDoctor Not Found!\n"; return; }
        cout << "\n1. Mark On Duty\n2. Mark Off Duty\nEnter Choice: "; cin >> choice;
        if (choice != 1 && choice != 2) { cout << "\nInvalid Choice!\n"; return; }
        d->setDuty(choice == 1);
        cout << "\nDoctor is now " << (choice == 1 ? "On" : "Off") << " Duty!\n";
    }
};

int main() {
    Hospital hospital;
    int choice;
    do {
        cout << "\n\n====================================\n          CITY CARE HOSPITAL"
             << "\n====================================\n1. View All Doctors"
             << "\n2. Register Patient & Book Appointment\n3. View All Appointments"
             << "\n4. Check Doctor Availability\n5. Cancel Appointment"
             << "\n6. Update Doctor Duty Status\n7. Exit\n\nEnter Your Choice: ";
        cin >> choice;
        switch (choice) {
            case 1: hospital.showDoctors(); break;
            case 2: hospital.bookAppointment(); break;
            case 3: hospital.showAppointments(); break;
            case 4: hospital.checkAvailability(); break;
            case 5: hospital.cancelAppointment(); break;
            case 6: hospital.updateDoctorStatus(); break;
            case 7: cout << "\nThank You for Visiting City Care Hospital!\nHave a Healthy Day!"; break;
            default: cout << "\nInvalid Choice! Please Try Again.";
        }
    } while (choice != 7);
}