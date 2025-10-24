import { Component } from '@angular/core';
import { Form } from './components/form/form.component';
import { List } from './components/list/list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Form, List],
})
export class App {}
