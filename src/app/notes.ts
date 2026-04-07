export interface Note {
  id: number,
  title: string,
  text: string,
}

const NOTES: Note[] = [
    {
        id: 1,
        title: "Make my first angular project",
        text: ""
    }, {
        id: 2,
        title: "My recovery codes",
        text: "aaaaaa-aaaaaa-aaaaa-aaaaaa"   
    }
]

const getNotes = () => {
    const savedNotes = localStorage.getItem('notes')
    return savedNotes == null ? NOTES : JSON.parse(savedNotes)
}

export class NoteStorage {
  static notes: Note[] = getNotes()

  static findNote(id: number) {
    return this.notes.find(n => n.id === id)
  }

  static addNote(title: string, text: string) {
    const note = {
        id: Math.max(0, ...this.notes.map(n => n.id)) + 1,
        title,
        text,
    }
    this.notes.push(note)
    this.save()
  }

  static removeNote(note: Note) {
    const noteIndex = this.notes.indexOf(note)
    if (noteIndex !== -1) {
      this.notes.splice(noteIndex, 1)
      this.save()
    }
  }

  private static save() {
    localStorage.setItem('notes', JSON.stringify(this.notes))
  }
}
