function main() {
  let fullname = document.getElementById("fullname").value.split(" ");
  let email = document.getElementById("email").value;
  let username = document.getElementById("username").value;
  let pass = document.getElementById("pass").value;
  let radioM = document.getElementById("radioM");
  let radioF = document.getElementById("radioF");
  let rules = document.getElementById("rules");
  let sax = fullname[0];
  let gvar = fullname[1];
  let Name = (document.getElementById("Name").innerHTML = sax);
  let LName = (document.getElementById("LName").innerHTML = gvar);
  let emailo = (document.getElementById("emailo").innerHTML = email);
  let passwordo = (document.getElementById("passwordo").innerHTML = pass);
  let username1 = (document.getElementById("username1").innerHTML = username);

  let genderResult = "";
  if (radioM.checked) {
    genderResult = "Male";
  } else if (radioF.checked) {
    genderResult = "Female";
  }
  document.getElementById("gender").innerHTML = genderResult;
  if (rules.checked) {
    ruliko.innerHTML = "გაეცნო წესებს(დახვრიტეთ)";
  } else {
    ruliko.innerHTML = "მონიშნე დამპალო";
  }
}
