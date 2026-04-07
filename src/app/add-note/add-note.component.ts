import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NoteStorage } from '../notes';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-note',
  imports: [ReactiveFormsModule],
  templateUrl: './add-note.component.html',
  styleUrl: './add-note.component.scss'
})
@Inject(Router)
export class AddNoteComponent {
  addNoteForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    text: new FormControl('')
  })
  private router: Router

  constructor(router: Router) {
    this.router = router
  }

  addNote() {
    NoteStorage.addNote(this.addNoteForm.value.title!, this.addNoteForm.value.text!)
    this.router.navigateByUrl('')
  }
}
