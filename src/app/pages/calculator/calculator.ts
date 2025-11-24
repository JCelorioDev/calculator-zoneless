import { CommonModule } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { CalculatorButton } from './calculator-button/calculator-button';

@Component({
  selector: 'app-calculator',
  imports: [CommonModule, CalculatorButton],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
})
export class Calculator {

}
