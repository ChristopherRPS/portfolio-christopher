import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite abrir el servidor de desarrollo desde otros dispositivos en tu
  // misma red (por ejemplo, para probar el sitio en el celular). Next.js
  // bloquea por defecto las peticiones a los assets internos (/_next/*)
  // que no vengan de "localhost", devolviendo 403 y dejando la página sin
  // JavaScript (por eso los estilos cargan pero nada responde a clics).
  // Agrega aquí cualquier IP/host de red local que uses para probar.
  allowedDevOrigins: ["192.168.18.8"],
};

export default nextConfig;
