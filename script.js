function show() {
    let Name = document.getElementById("Name").value
    document.getElementById("result").innerHTML="Thanks " + Name +"!"
}
function myFunction() {
     var checkBox1 = document.getElementById("Art");
     var checkBox2 = document.getElementById("Dance");
     var checkBox3 = document.getElementById("Michif");
     var checkBox4 = document.getElementById("Louis Riel");
     var checkBox5 = document.getElementById("Fur Trade");
     var checkBox6 = document.getElementById("Self-Government");
     var checkBox7 = document.getElementById("Red River Resistance");
     var text = document.getElementById("text");
     if (checkBox1.checked == true){
    text.style.display = "block";
  } else if (checkBox2.checked == true){
     text.style.display = "block";
  } else if (checkBox3.checked == true){
     text.style.display = "block";
  } else if (checkBox4.checked == true){
     text.style.display = "block";
  } else if (checkBox5.checked == true){
     text.style.display = "block";
  } else if (checkBox6.checked == true){
     text.style.display = "block";
  }else if (checkBox7.checked == true){
     text.style.display = "block";
  }else {
    text.style.display = "none";
  }
}