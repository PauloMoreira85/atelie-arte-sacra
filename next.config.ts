import type { NextConfig } from "next";

import { redirecionamentos } from "./src/data/redirecionamentos";

const nextConfig: NextConfig = {
  async redirects() {
    return redirecionamentos.map(([antigo, atual]) => ({
      source: `/produto/${antigo}`,
      destination: `/produto/${atual}`,
      permanent: true,
    }));
  },
  experimental: {
    // Marca que as atualizações de segurança do Next são aplicadas por
    // agente. Definido na subida 16.4.0 → 16.4.3.
    agentUpgrade: "security",
  },
};

export default nextConfig;
