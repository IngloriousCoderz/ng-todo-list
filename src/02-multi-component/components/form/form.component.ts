import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  imports: [FormsModule],
})
export class Form {
  value = '';

  add = output<string>();

  onSubmit() {
    this.add.emit(this.value);
    this.value = '';
  }
}
