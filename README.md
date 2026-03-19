# Dr. Freud — Consultorio Virtual

Aplicación Next.js que simula una conversación con Sigmund Freud, powered by Claude (Anthropic).

## Estructura del proyecto

```
freud-chat/
├── app/
│   ├── layout.jsx          # Layout raíz con fuentes
│   ├── globals.css         # Reset CSS
│   ├── page.jsx            # UI del chat (client component)
│   └── api/
│       └── chat/
│           └── route.js    # Proxy seguro → Anthropic API
├── package.json
├── next.config.js
├── .env.local.example      # Template de variables de entorno
└── .gitignore              # Excluye node_modules y .env.local
```

## Setup local

```bash
# 1. Instalar dependencias
npm install

# 2. Crear archivo de entorno
cp .env.local.example .env.local
# Editá .env.local y pegá tu API key de Anthropic

# 3. Correr en desarrollo
npm run dev
# Abrí http://localhost:3000
```

## Deploy en Vercel (recomendado)

Ver instrucciones completas en el README o seguir los pasos de deploy.
