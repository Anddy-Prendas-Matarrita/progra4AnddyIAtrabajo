type OllamaStreamChunk = {
  message?: { content: string };
  done: boolean;
};

const OLLAMA_URL = "http://localhost:11434";

export async function askLocalModel(
  prompt: string,
  model = "qwen2.5:3b"
): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45_000);

  try {
    const response = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }],
        stream: true
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(
        `Error al consultar el modelo local: ${response.status}`
      );
    }

    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    let fullContent = "";
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        if (!line.trim()) continue;
        const chunk = JSON.parse(line) as OllamaStreamChunk;
        if (chunk.message?.content) fullContent += chunk.message.content;
        if (chunk.done) return fullContent.trim();
      }
    }

    return fullContent.trim();
  } finally {
    clearTimeout(timeout);
  }
}

export async function isOllamaAvailable(): Promise<boolean> {
  try {
    const res = await fetch(`${OLLAMA_URL}/api/tags`);
    return res.ok;
  } catch {
    return false;
  }
}