import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-calculator',
  imports: [CommonModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
})
export class Calculator {
  private values = signal<number[]>([]);
  private resul = signal<number>(0);
  public cadena = signal<string>('');
  private selectOperation = signal<string>('');


  showValue = computed(() => this.values());
  showResul = computed(() => this.resul());
  showCadena = computed(() => this.cadena());

  onClick(value:number[]):void {
    this.values.update((current) => [...current, ...value]);
    console.log(this.values());
    this.cadena.update((current) => current.concat(value[0].toString()));
  }

  operation(opc:string):void {
    switch(opc) {
      case 'mul' : {
        if (this.values.length <= 1) {
          this.resul.set(1);
        }

        this.selectOperation.set('mul');
      this.cadena.update((current) => current.concat('x')); return
      }

      case 'sum' : {
        this.selectOperation.set('sum');
        this.cadena.update((current) => current.concat('+')); return
      }
    }
  }

  resetResult():void {
    this.values.set([]);
    this.cadena.set('');
    this.resul.set(0);
  }

  setValueCadena():void {

    if (this.selectOperation() == 'sum') {
      this.values().forEach((value) => {
        this.resul.update((current) => value + current);
      })
    } else if (this.selectOperation() == 'mul') {
      this.values().forEach((value) => {
        this.resul.update((current) => value * current);
      })
    }


    this.cadena.set(this.resul().toString());
  }
}
