import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-ecommerce2',
  templateUrl: './ecommerce2.component.html',
  styleUrls: ['./ecommerce2.component.scss']
})
export class Ecommerce2Component implements OnInit {

  @ViewChild('ecom2')ecom2 !: NgForm

  constructor(private snackbar : MatSnackBar) { }

  ngOnInit(): void {
  }


  OnSubmit(){
    if(this.ecom2.valid){
      this.ecom2.reset()

      this.OpenSnackBar('Product Review Submited successfully....')
    }
  }


  OpenSnackBar(msg:string){
    this.snackbar.open(msg,'close',{
      duration:3000,
      verticalPosition:'top',
      horizontalPosition:'left'
    })
  }
}
