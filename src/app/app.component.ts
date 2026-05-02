import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms'
import { EmployeeModel } from './model/Employee';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
 
  employeeForm: FormGroup = new FormGroup({});

  employeeObj: EmployeeModel = new EmployeeModel();

  employeeList: EmployeeModel[] = [];

  constructor() {
    this.createForm();
    const oldData = localStorage.getItem('EmpData');
    if(oldData != null) {
      const parseData = JSON.parse(oldData);
      this.employeeList = parseData;
    }
  }

  createForm() {
    this.employeeForm = new FormGroup ({
      empId: new FormControl(this.employeeObj.empId),
      name: new FormControl(this.employeeObj.name),
      city: new FormControl(this.employeeObj.city),
      address: new FormControl(this.employeeObj.address),
      contactNo: new FormControl(this.employeeObj.contactNo),
      emailId: new FormControl(this.employeeObj.emailId),
      pincode: new FormControl(this.employeeObj.pincode),
      state: new FormControl(this.employeeObj.state)
    })
  }

  onSave() {
    const oldData = localStorage.getItem('EmpData');
    if(oldData != null) {
      const parseData = JSON.parse(oldData);
      this.employeeForm.controls['empId'].setValue(parseData.length+1);
      this.employeeList.unshift(this.employeeForm.value);
    } else {
      this.employeeForm.controls['empId'].setValue(1);
      this.employeeList.unshift(this.employeeForm.value);
    }
    localStorage.setItem('EmpData', JSON.stringify(this.employeeList));
    let record = this.employeeList.find(x=>x.empId == this.employeeForm.controls['empId'].value);
    this.employeeObj = record as EmployeeModel;
    this.createForm();
  }

  onEdit(model: EmployeeModel) {
    this.employeeObj = model;
    this.createForm();
  }

  onUpdate() {
    const record = this.employeeList.find(x=>x.empId == this.employeeForm.controls['empId'].value)
    if(record != undefined) {
      record.name = this.employeeForm.controls['name'].value;
      record.contactNo = this.employeeForm.controls['contactNo'].value;
      record.emailId = this.employeeForm.controls['emailId'].value;
      record.city = this.employeeForm.controls['city'].value;
      record.state = this.employeeForm.controls['state'].value;
      record.pincode = this.employeeForm.controls['pincode'].value;
    }

    localStorage.setItem('EmpData', JSON.stringify(this.employeeList))
    this.employeeObj = new EmployeeModel();
    this.createForm();
  }

  onRemove(id: number) {

    const str = confirm("Are you sure?");
    if(str) {
      const index = this.employeeList.findIndex(x=>x.empId == id);
      this.employeeList.splice(index, 1);
      localStorage.setItem('EmpData', JSON.stringify(this.employeeList));
    }
  }

  onReset() {
    this.employeeObj = new EmployeeModel();
    this.createForm();
  }


}
