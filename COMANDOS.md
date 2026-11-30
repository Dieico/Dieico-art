# 🛠️ Comandos do Portfólio (Dieico.)

Site no ar: **https://dieico-art.vercel.app**
Repositório: **https://github.com/Dieico/Dieico-art**

---

## 0. Abrir a pasta do projeto (sempre primeiro)

```powershell
cd "C:\Users\Usuario\Documents\Carreira 3D - Diego Linhares\Emprego\02 - Portfolios\Portfolio_Web_2026"
```

---

## 1. Editar conteúdo pelo CMS (o mais usado)

```powershell
npm run cms
```

- Painel do CMS: **http://localhost:3000/admin**
- Prévia do site: **http://localhost:3000**
- Para parar: `Ctrl + C` no terminal.

> Depois de editar e clicar **Save** no CMS, as mudanças ficam só no seu PC.
> Para elas irem para o site online, rode o passo 2.

---

## 2. Publicar no site (Vercel)

```powershell
npm run deploy
```

Isso faz `git add` + `git commit` + `git push` de uma vez.
A Vercel atualiza o site em ~1 minuto.

**Versão manual (se quiser escrever sua própria mensagem):**

```powershell
git add .
git commit -m "descreva o que mudou"
git push
```

> ⚠️ Se aparecer `nothing to commit`, é porque não houve mudança — está tudo certo.

---

## 3. Ver o site sem o CMS

```powershell
npm run dev
```

Abre em **http://localhost:3000**

---

## 4. Conferir se tem erro no código (antes de publicar)

```powershell
.\node_modules\.bin\tsc.cmd --noEmit
```

Sem nada escrito na saída = tudo ok.

---

## 5. Imagens e arquivos

| O quê | Onde colocar | Como referenciar no CMS |
|---|---|---|
| Imagens dos jogos | `public/images/games/` | `/images/games/nome.webp` |
| Imagens dos cases | `public/images/projects/` | `/images/projects/nome.webp` |
| Modelos 3D (.glb) | `public/models/` | `/models/nome.glb` |

- Prefira **.webp** ou **.jpg** com menos de **~500 KB**.
- Nomes de arquivo **sem espaço e sem acento** (ex.: `fortal-step-01.webp`).

### Compactar um modelo 3D

```powershell
npm run pack:3d
```

---

## 6. Problemas comuns

### "Tina Dev server is already in use… port 9000"
O CMS já está aberto em outro terminal. Use o que já está aberto **ou** feche tudo:

```powershell
Get-Process node | Stop-Process
```

Depois rode `npm run cms` de novo.

### "Port 3000 is in use"
Mesmo caso acima — feche os processos `node` e rode de novo.

### Erro no `git push` (login / repository not found)
Confira o endereço do repositório:

```powershell
git remote -v
```

Deve mostrar `https://github.com/Dieico/Dieico-art.git`. Se não:

```powershell
git remote set-url origin https://github.com/Dieico/Dieico-art.git
```

### Ver o que mudou antes de publicar

```powershell
git status
```

### Desfazer mudanças locais em um arquivo (antes do commit)

```powershell
git restore caminho/do/arquivo
```

### Faltam pacotes / `node_modules` quebrado

```powershell
npm install
```

---

## 7. Fluxo resumido do dia a dia

```text
1. cd "...\Portfolio_Web_2026"
2. npm run cms          → edita em localhost:3000/admin → Save
3. Ctrl + C             → fecha o CMS
4. npm run deploy       → publica
5. Espera ~1 min        → confere em dieico-art.vercel.app
```
