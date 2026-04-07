import { Component } from '@angular/core';
import { Note, NoteStorage } from '../notes';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-notes-list',
  imports: [RouterLink],
  templateUrl: './notes-list.component.html',
  styleUrl: './notes-list.component.scss',
})
export class NotesListComponent {
  notes = NoteStorage.notes

  show(note: Note) {
    window.alert(note.title)
  }
}
