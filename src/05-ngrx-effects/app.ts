import { Component } from '@angular/core';
import { Form } from './form/form';
import { List } from './list/list';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Form, List],
})
export class App {}
