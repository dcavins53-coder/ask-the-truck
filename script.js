const proxyUrl = "https://deirdre53-coder.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck() {
  const question = questionBox.value.trim();

  if (question === "") {
    statusText.textContent = "Type a question first.";
    return;
  }

  answer.textContent = "";
  statusText.textContent = "Thinking...";

  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question }),
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = data.error || "Something went wrong.";
      return;
    }

    statusText.textContent = "";
    answer.textContent = data.reply;
  } catch (error) {
    console.error(error);
    statusText.textContent = "Can't reach the proxy. Try again in a minute.";
  }
}

askButton.addEventListener("click", askTruck);
askButton.disabled = true;
// ...inside try/catch, restore it in a finally block:
} finally {
  askButton.disabled = false;
}

questionBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    askTruck();
  }
});