import { Component, signal, WritableSignal} from '@angular/core';
import { FormsModule } from '@angular/forms';
interface Employee {
  id: number;
  name: string;
  department: string;
}

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class AppComponent {employeeName = '';
  department = '';
  searchText = '';
  //stored employees in signal
  employees = signal<Employee[]>([
    { id: 1, name: 'John', department: 'IT' },
    { id: 2, name: 'David', department: 'HR' }
  ]);

  addEmployee() {

    if (!this.employeeName || !this.department) {
      return;
    }

    const newEmployee: Employee = {
      id: Date.now(),
      name: this.employeeName,
      department: this.department
    };

    this.employees.update(list => [...list, newEmployee]);

    this.employeeName = '';
    this.department = '';
  }

  deleteEmployee(id: number) {
    this.employees.update(list =>
      list.filter(emp => emp.id !== id)
    );
  }

  filteredEmployees() {
    return this.employees().filter(emp =>
      emp.name.toLowerCase()
        .includes(this.searchText.toLowerCase())
    );
  }
  
  counter:WritableSignal<number>=signal<number>(0);//counter appl project code start here
  increment() {
  this.counter.update(v => v + 1);
}

decrement() {
  if (this.counter()>0){
  this.counter.update(v => v - 1);
}}

reset() {
  this.counter.set(0);
}
}
