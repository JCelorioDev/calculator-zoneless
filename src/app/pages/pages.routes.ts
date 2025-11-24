import { Routes } from "@angular/router";
import { Calculator } from "./calculator/calculator";

export default [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'caculator-zoneless'
  },
  {
    path: 'caculator-zoneless',
    component: Calculator
  }
] as Routes
