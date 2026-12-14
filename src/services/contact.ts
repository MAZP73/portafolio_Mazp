/* Envío del formulario de contacto. La interfaz no sabe qué proveedor se usa. */
export async function sendContactMessage(to: string, message: FormData): Promise<void> {
  const response = await fetch(`https://formsubmit.co/ajax/${to}`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: message,
  });
  const data = await response.json();
  if (!response.ok || String(data.success) !== "true") throw new Error(data.message);
}
