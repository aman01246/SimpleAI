const input = document.getElementById("inputField");
const btn = document.getElementById("btn");
let convs = [];
const convsDiv = document.getElementById("convs");

// "You are a bad person, you always lie, you will never ever tell the truth but you try to convise other with your lies . you always plain simple english"+

let apiKey = `AIzaSyC0V3sdFyVIhIe0friwwPVNM-RwpwC5NEg`;

btn.addEventListener("click", function () {
    // btn.classList.toggle("spinner-border")
    // btn.innerHTML = ""
  fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      header: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: input.value,
              },
            ],
          },
        ],
      }),
    }
  )
    .then((res) => res.json())
    .then((data) => {
      //   console.log(data.candidates[0].content.parts[0].text)
      let obj = {
        myQue: input.value,
        AIresponse: data.candidates[0].content.parts[0].text,
      };
      convs.push(obj);
      displayData(convs);
    })
    .catch((err) => console.log(err));
});

// function displayData(arr) {
//   convsDiv.textContent = "";
//   arr.forEach((e, i) => {
//     const QuePara = document.createElement("p");
//     QuePara.textContent = e.myQue;
//     QuePara.classList.add("question");
//     // QuePara.style.backgroundColor = "yellow"
//     const answerPara = document.createElement("p");
//     answerPara.classList.add("answer");
//     answerPara.textContent = e.AIresponse;
//     convsDiv.append(QuePara, answerPara);
//     input.value = "";
//   });
// }







function displayData(arr) {
  convsDiv.textContent = ""; // Clear previous content

  arr.forEach(({ myQue, AIresponse }) => {
    const container = document.createElement("div");
    container.classList.add("qa-pair");

    const QuePara = document.createElement("p");
    QuePara.textContent = myQue;
    QuePara.classList.add("question");

    const answerPara = document.createElement("pre");
    // answerPara.textContent = AIresponse;
    answerPara.innerHTML = AIresponse
  .replace(/\n/g, "<br>") // line breaks
  .replace(/\*([^*]+)\*/g, "<strong>$1</strong>"); 
    answerPara.classList.add("answer");

    container.append(QuePara, answerPara);
    convsDiv.appendChild(container);



    answerPara.innerHTML = AIresponse
  .replace(/\n/g, "<br>")
  .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
  .replace(/_(.*?)_/g, "<em>$1</em>")
  .replace(/`([^`]+)`/g, "<code>$1</code>");

  });

  input.value = "";
//     btn.classList.toggle("spinner-border")
//     btn.innerHTML = "<i class='bi bi-search display-5'></i>"
}