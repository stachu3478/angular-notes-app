import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { NoteStorage } from '../notes';

@Component({
  selector: 'app-note-detail',
  imports: [RouterLink],
  templateUrl: './note-detail.component.html',
  styleUrl: './note-detail.component.scss'
})
export class NoteDetailComponent {
  activeRoute = inject(ActivatedRoute);
  router = inject(Router);
  id = Number(this.activeRoute.snapshot.paramMap.get('id'));
  note = NoteStorage.findNote(this.id);

  deleteNote() {
    if (this.note && confirm("Are you sure?")) {
      NoteStorage.removeNote(this.note)
      this.router.navigateByUrl('')
    }
  }
}
