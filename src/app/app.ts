import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('registercalc');

  firstValue: number = 0;
  secondValue: number = 0;
  thirdValue: string = '';
  finalValue: string = '0';
  
  calculateFinal(value: number){
    if(value < 1000){
      this.finalValue = value.toString() + "Ω";
    }else if(value >= 1000 && value < 1000*1000){
      this.finalValue = value / 1000 + 'KΩ';
    } else if(value >= 1000*1000){
      this.finalValue = value / (1000*1000) + 'MΩ';
    }
  }

  firstFn(num: number){
    this.firstValue = num;
  }
  secondFn(num: number){
    this.secondValue = num;
  }
  thirdFn(num: number){
    if(num == 0){
      this.thirdValue = '';
    } else if(num == 1){
      this.thirdValue = '0';
    } else if(num == 2){
      this.thirdValue = '00';
    } else if(num == 3){
      this.thirdValue = '000';
    } else if(num == 4){
      this.thirdValue = '0000';
    } else if(num == 5){
      this.thirdValue = '00000';
    } else if(num == 6){
      this.thirdValue = '000000';
    } else if(num == 7){
      this.thirdValue = '0000000';
    } else if(num == 8){
      this.thirdValue = '00000000';
    } else if(num == 9){
      this.thirdValue = '000000000';
    }

    this.calculateFinal(parseInt(this.firstValue.toString() + this.secondValue.toString() + this.thirdValue));
  }

  resetFn(){
    this.firstValue = 0;
    this.secondValue = 0;
    this.thirdValue = '';
    this.finalValue = '0';
  }
}
