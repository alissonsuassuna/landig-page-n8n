const form = document.getElementById("contactForm");
const messageDiv = document.getElementById("responseMessage");

const telefoneInput = document.getElementById('telefone');

telefoneInput.addEventListener('input', function (event) {
  let value = event.target.value;
  value = value.replace(/\D/g, ''); 
  value = value.replace(/^(\d{2})(\d)/, '($1) $2'); 
  value = value.replace(/(\d{5})(\d)/, '$1-$2'); 
  event.target.value = value.substring(0, 15); 
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = {
    nome: form.nome.value.trim(),
    email: form.email.value.trim(),
    ddi: form.ddi.value.trim(),
    telefone: form.telefone.value.replace(/\D/g, '').trim()
  };

  const apiUrl = "https://curso-n8n-n8n.hhcles.easypanel.host/webhook/land_page_workshop";

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error("Erro ao enviar os dados.");
    }

    const data = await response.json();

    messageDiv.textContent = "✅ Dados enviados com sucesso!";
    messageDiv.className = "message success";
    form.reset();
  } catch (error) {
    console.error(error);
    messageDiv.textContent = "❌ Ocorreu um erro ao enviar. Tente novamente.";
    messageDiv.className = "message error";
  }
});