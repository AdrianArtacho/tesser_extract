var dict = new Dict("inputDict");
var notes = dict.get("notes");
var numNotes = notes.length;

for (var i = 0; i < numNotes; i++) {
    var note = notes[i];
    var outList = [note.note_id, note.start_time];
    if (i < numNotes - 1) {
        outList.push(notes[i + 1].start_time);
    }
    outlet(0, outList);
}