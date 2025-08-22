document.addEventListener("DOMContentLoaded", function () {
  const chatMessages = document.getElementById("chat-messages");
  const userInput = document.getElementById("user-input");
  const sendButton = document.getElementById("send-button");
  const typingIndicator = document.getElementById("typing-indicator");
  const serverStatus = document.getElementById("server-status");

  // Dirección del servidor (preconfigurada)
  const serverUrl = "http://127.0.0.1:8000";
  let isConnected = false;

  // Intentar conectar al servidor al cargar la página
  checkServerConnection();

  // Función para verificar la conexión al servidor
  async function checkServerConnection() {
    try {
      const response = await fetch(`${serverUrl}/health`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        isConnected = true;
        serverStatus.classList.add("connected");
      } else {
        showError("Servidor no disponible en este momento");
      }
    } catch (error) {
      showError(
        "No se pudo conectar al servidor. Asegúrate de que esté ejecutándose en 127.0.0.1:8000"
      );
    }
  }

  // Función para mostrar errores
  function showError(message) {
    const errorDiv = document.createElement("div");
    errorDiv.classList.add("error-message");
    errorDiv.textContent = message;
    chatMessages.appendChild(errorDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Función para obtener la hora actual formateada
  function getCurrentTime() {
    const now = new Date();
    return `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`;
  }

  // Función para agregar mensaje al chat
  function addMessage(message, isUser) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message");
    messageDiv.classList.add(isUser ? "user-message" : "bot-message");

    messageDiv.textContent = message;

    const timestamp = document.createElement("div");
    timestamp.classList.add("timestamp");
    timestamp.textContent = getCurrentTime();

    messageDiv.appendChild(timestamp);
    chatMessages.appendChild(messageDiv);

    // Scroll al final del chat
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Función para enviar mensaje al servidor
  async function sendMessageToServer(message) {
    if (!isConnected) {
      showError("No hay conexión con el servidor");
      return;
    }

    try {
      typingIndicator.style.display = "block";

      // Enviar mensaje al servidor
      const response = await fetch(`${serverUrl}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: message }),
      });

      if (!response.ok) {
        throw new Error(`Error del servidor: ${response.status}`);
      }

      const data = await response.json();

      typingIndicator.style.display = "none";

      // Mostrar respuesta del bot
      if (data.response) {
        addMessage(data.response, false);
      } else {
        addMessage("No recibí una respuesta válida del servidor", false);
      }
    } catch (error) {
      typingIndicator.style.display = "none";
      showError("Error al conectar con el servidor: " + error.message);
      isConnected = false;
      serverStatus.classList.remove("connected");
    }
  }

  // Manejar el envío de mensajes
  function sendMessage() {
    const message = userInput.value.trim();

    if (message) {
      addMessage(message, true);
      userInput.value = "";

      sendMessageToServer(message);
    }
  }

  // Event listeners
  sendButton.addEventListener("click", sendMessage);

  userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
});
