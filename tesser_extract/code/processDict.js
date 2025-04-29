function processDict(dict) {
  if (!dict) dict = new Dict("---collected_notes"); 
  
  // Debug: Print the entire dictionary
  post("Full dictionary content:", JSON.stringify(dict.get()) + "\n");
  
  var notes = dict.get("notes");
  if (!notes) {
    post("ERROR: No 'notes' array\n");
    return;
  }

  // Debug: Print the first note
  post("First note:", JSON.stringify(notes[0]) + "\n");

  // Rest of the code...
}