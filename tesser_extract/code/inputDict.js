function bang() {
  var dict = new Dict("collected_notes");
  post("Full dict content:", JSON.stringify(dict.get()) + "\n");
  
  var notes = dict.get("notes");
  if (!notes) {
    post("ERROR: No 'notes' key\n");
    return;
  }

  for (var i = 0; i < notes.length; i++) {
    var note = notes[i];
    outlet(0, [note.note_id, note.start_time]);
  }
}