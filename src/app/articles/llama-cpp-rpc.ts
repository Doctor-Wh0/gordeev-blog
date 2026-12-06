import { Article } from './types';

export const llamaCppRpc: Article = {
  slug: 'llama-cpp-rpc-two-gpus',
  date: '2026-12-06',
  tags: ['LLM', 'llama.cpp', 'GPU', 'RPC', 'Windows'],
  title: {
    ru: 'Две видеокарты — одна модель: запускаем LLM локально через RPC',
    en: 'Two GPUs, One Model: Running LLMs Locally via RPC',
  },
  excerpt: {
    ru: 'Как объединить видеокарты от двух компьютеров и запустить большую языковую модель на их общей памяти. Пошагово: llama.cpp, RPC, Windows, RTX 5070 Ti + RTX 3060.',
    en: 'How to combine GPUs from two computers and run a large language model on their combined memory. Step-by-step: llama.cpp, RPC, Windows, RTX 5070 Ti + RTX 3060.',
  },
  content: {
    ru: `
Ты держишь в руках видеокарту на 16 ГБ, а тебе нужна модель на 24+ ГБ. Или просто хочется поэкспериментировать с большими моделями, а одной карты не хватает. В этой статье покажу, как объединить GPU от двух компьютеров в одну «виртуальную» карту и запустить на ней большую LLM — всё через llama.cpp и его RPC-режим.

Конкретный случай: **RTX 5070 Ti 16 ГБ** (настольный ПК) + **RTX 3060 6 ГБ** (ноутбук). Совокупно ~22 ГБ видеопамяти — этого хватает для Qwen3 27B в квантизации IQ4_XS (~14 ГБ) с запасом на контекст.

## Что понадобится

| Компонент | Роль |
|-----------|------|
| ПК с более мощной картой (5070 Ti) | **Head** — запускает llama-server и Open WebUI |
| Ноутбук с второй картой (3060) | **Worker** — отдаёт свою VRAM по сети |
| Один и тот же билд llama.cpp | На обеих машинах |
| GGUF-файл модели | Только на ПК |

**Важно знать заранее:**

- RPC работает **без шифрования**. Используй только домашнюю сеть или VPN.
- Скорость генерации будет ниже, чем на одной карте — сеть (даже гигабитная) — узкое место.
- Версии llama.cpp на ПК и ноутбуке **должны быть одинаковыми**. Разные версии = несовместимость.

---

## Шаг 1. Скачиваем llama.cpp (одинаковый билд)

Переходи на страницу релизов: [github.com/ggml-org/llama.cpp/releases](https://github.com/ggml-org/llama.cpp/releases)

Найди свежий pre-release (тег вида \`bXXXXX\`). Скачай архив **Windows CUDA** — имя будет примерно таким:

\`\`\`
llama-bXXXXX-bin-win-cuda-cu12.4-x64.zip
\`\`\`

Выбирай версию CUDA под свой драйвер. Посмотреть текущую версию можно командой:

\`\`\`powershell
nvidia-smi
\`\`\`

Распакуй архив **на обеих машинах** в одну и ту же папку, например:

\`\`\`
C:\\llama\\
\`\`\`

После распаковки в папке должны быть:
- \`llama-server.exe\`
- \`rpc-server.exe\` (иногда называется \`ggml-rpc-server.exe\`)
- Набор DLL: \`ggml-cuda.dll\`, \`ggml-rpc.dll\` и другие

> **Если \`rpc-server.exe\` нет** — попробуй другой свежий билд. В крайнем случае придётся собирать из исходников с флагами \`-DGGML_RPC=ON -DGGML_CUDA=ON\`.

---

## Шаг 2. Скачиваем модель (только на ПК)

Модель нужна только на «голове» — на ноутбуке она не хранится.

Рекомендую: **Unsloth Qwen3.8-27B UD-IQ4_XS** (~14.4 ГБ). Это хороший баланс между качеством и размером.

Страница модели: [huggingface.co/unsloth/Qwen3.8-27B-GGUF](https://huggingface.co/unsloth/Qwen3.8-27B-GGUF)

Скачай файл с именем \`Qwen3.8-27B-UD-IQ4_XS.gguf\` (или похожим). Два варианта:

**Через браузер** — просто нажми Download на Hugging Face.

**Через CLI** (удобнее для больших файлов):

\`\`\`powershell
pip install -U "huggingface_hub[cli]"
hf download unsloth/Qwen3.8-27B-GGUF --include "*UD-IQ4_XS*" --local-dir C:\\models
\`\`\`

Файл должен оказаться, например, здесь:

\`\`\`
C:\\models\\Qwen3.8-27B-UD-IQ4_XS.gguf
\`\`\`

---

## Шаг 3. Настраиваем фаервол (обе машины)

RPC-сервер слушает порт, и Windows по умолчанию его заблокирует. Нужно открыть:

| Порт | Где открыть | Зачем |
|------|-------------|-------|
| **50052** | Обе машины | RPC-связь между ПК и ноутбуком |
| **8080** | Только ПК | llama-server (API для Open WebUI) |

**Как открыть порт в Windows:**

1. Пуск → «Панель управления» → «Система и безопасность» → «Брандмауэр Windows Defender» → «Дополнительные параметры»
2. Слева: «Правила для входящих подключений» → «Создать правило»
3. Тип: **Порт** → TCP → введи \`50052\`
4. «Разрешить подключение»
5. Профиль: поставь галочку **Частная** (и Областная, если нужно)
6. Дай правило имя, например «llama RPC» → Готово

Повтори для порта \`8080\` на ПК.

---

## Шаг 4. Узнаём IP-адрес ноутбука

На ноутбуке открой PowerShell и введи:

\`\`\`powershell
ipconfig
\`\`\`

Найди блок «Адаптер Ethernet» или «Адаптер Wi-Fi» и запиши **IPv4-адрес** — он будет вида \`192.168.1.x\`. Это твой \`IP-НОУТБУКА\`, понадобится в следующем шаге.

> Оба компьютера должны быть в одной подсети (обычно так и есть в домашней сети).

---

## Шаг 5. Запускаем Worker (ноутбук)

Открой PowerShell, перейди в папку с llama.cpp и запусти RPC-сервер:

\`\`\`powershell
cd C:\\llama
.\\rpc-server.exe -H 0.0.0.0 -p 50052
\`\`\`

Если всё хорошо, увидишь примерно такое:

\`\`\`
Starting RPC server ...
  endpoint       : 0.0.0.0:50052
Devices:
  CUDA0: NVIDIA GeForce RTX 3060 Laptop GPU (6144 MiB, xxxx MiB free)
\`\`\`

**Не закрывай это окно** — ноутбук теперь отдаёт свою GPU по сети.

> Можно ограничить объём VRAM, который отдаётся:
> \`\`\`powershell
> .\\rpc-server.exe -H 0.0.0.0 -p 50052 -m 5000
> \`\`\`
> Флаг \`-m\` принимает значение в мегабайтах.

---

## Шаг 6. Запускаем Head (ПК)

Теперь самое интересное. На ПК в папке \`C:\\llama\` выполни:

\`\`\`powershell
.\\llama-server.exe -m "C:\\models\\Qwen3.8-27B-UD-IQ4_XS.gguf" --rpc 192.168.1.50:50052 -ngl 99 -c 35000 --host 0.0.0.0 --port 8080
\`\`\`

Замени \`192.168.1.50\` на реальный IP своего ноутбука.

### Разбор флагов

| Флаг | Что делает |
|------|------------|
| \`-m "путь"\` | Путь к GGUF-файлу модели |
| \`--rpc IP:порт\` | Адрес worker'а (ноутбука) |
| \`-ngl 99\` | Отдать максимум слоёв на GPU (локальный + remote) |
| \`-c 35000\` | Размер контекста (токенов). Можно 4096, 8192, 16384 — как нужно |
| \`--host 0.0.0.0\` | Принимать подключения с любых адресов |
| \`--port 8080\` | Порт HTTP API |

### Как понять, что всё загрузилось

В логах при старте ищи строки:
- \`CUDA0\` — твоя локальная карта (5070 Ti)
- \`RPC0\` — удалённая карта (ноутбук)

Если \`RPC0\` присутствует — llama.cpp видит обе карты и сам распределит слои по свободной VRAM.

---

## Шаг 7. Подключаем Open WebUI

1. Открой Open WebUI (обычно на \`http://localhost:3000\`).
2. Перейди в **Settings → Connections** (или Admin → Connections).
3. Добавь новый connection или измени существующий:
   - Name: \`llama.cpp\`
   - API URL: \`http://localhost:8080\`
   - API Key: оставь пустым (или \`ollama\` — llama-server не проверяет)

llama-server отдаёт **OpenAI-compatible** API, поэтому Open WebUI работает с ним «из коробки».

> Можно оставить Ollama для маленьких моделей и параллельно иметь llama-server для больших.

---

## Шаг 8. Проверяем

### Worker жив?
В окне ноутбука (rpc-server) не должно быть ошибок. При генерации текста должна появляться активность.

### Обе карты задействованы?
Открой \`nvidia-smi\` на ПК и на ноутбуке. При генерации загрузка GPU должна расти **на обеих машинах**.

\`\`\`powershell
nvidia-smi
\`\`\`

### Генерация работает?
Отправь любой запрос в Open WebUI. Если ответ приходит — всё работает.

### Модель не влезает?

Если при загрузке появляется ошибка нехватки памяти:
- Уменьши контекст: \`-c 4096\`
- Возьми более лёгкую квантизацию (IQ3_XS, Q4_K_S)
- Явно укажи распределение: \`--tensor-split 0.75,0.25\` (75% на 5070 Ti, 25% на 3060)

---

## Полезные флаги

\`\`\`powershell
# Явное распределение VRAM между картами (доли)
--tensor-split 0.75,0.25

# Режим распределения по слоям
--split-mode layer

# Отключить прогрем (warmup) — иногда помогает при странных ошибках
--no-warmup

# Несколько параллельных запросов
-np 2
\`\`\`

---

## Типичные проблемы и решения

| Симптом | Что проверить |
|---------|---------------|
| Worker не подключается, timeout | Фаервол открыт? IP верный? Оба в одной подсети? \`rpc-server\` запущен? |
| Ошибка несовместимости версий | Скачай **один и тот же** zip на обе машины |
| Модель грузится только на локальной карте | Указан ли \`--rpc\`? Worker запущен и доступен? |
| Очень медленно | Нормально для сети. Попробуй гигабитный Ethernet вместо Wi-Fi |
| \`rpc-server\` падает | Попробуй другой билд, обнови драйверы NVIDIA |
| Нет \`rpc-server.exe\` в архиве | Попробуй другой релиз или собери из исходников |

---

## Чеклист перед первым запуском

- [ ] Один и тот же билд llama.cpp на ПК и ноутбуке
- [ ] \`rpc-server.exe -H 0.0.0.0 -p 50052\` запущен на ноутбуке
- [ ] Фаервол пропускает порт 50052 на обеих машинах (и 8080 на ПК)
- [ ] На ПК запущен \`llama-server\` с флагом \`--rpc IP-ноутбука:50052\`
- [ ] GGUF-модель лежит на ПК
- [ ] Open WebUI смотрит на \`http://localhost:8080\`
- [ ] \`nvidia-smi\` показывает загрузку на обеих картах при генерации

---

## Ссылки

- Релизы llama.cpp: [github.com/ggml-org/llama.cpp/releases](https://github.com/ggml-org/llama.cpp/releases)
- Модель Qwen3.8 27B: [huggingface.co/unsloth/Qwen3.8-27B-GGUF](https://huggingface.co/unsloth/Qwen3.8-27B-GGUF)
- Документация RPC: [github.com/ggml-org/llama.cpp — tools/rpc/README](https://github.com/ggml-org/llama.cpp/blob/master/tools/rpc/README.md)

---

*Обновлено: 12 ноября 2026. Для Windows 10/11 + NVIDIA CUDA.*
`,
    en: `
You have a 16 GB GPU but need a model that requires 24+ GB. Or maybe you just want to experiment with large models and a single card isn't enough. In this article I'll show you how to combine GPUs from two computers into one "virtual" card and run a large LLM on it — all through llama.cpp and its RPC mode.

The specific setup: **RTX 5070 Ti 16 GB** (desktop) + **RTX 3060 6 GB** (laptop). Combined ~22 GB of VRAM — enough for Qwen3 27B in IQ4_XS quantization (~14 GB) with room for context.

## What you'll need

| Component | Role |
|-----------|------|
| PC with the stronger GPU (5070 Ti) | **Head** — runs llama-server and Open WebUI |
| Laptop with the second GPU (3060) | **Worker** — shares its VRAM over the network |
| Same llama.cpp build | On both machines |
| Model GGUF file | Only on the PC |

**Good to know upfront:**

- RPC works **without encryption**. Use only your home network or a VPN.
- Generation speed will be lower than on a single card — the network (even gigabit) is the bottleneck.
- llama.cpp versions on both machines **must be identical**. Different versions = incompatibility.

---

## Step 1. Download llama.cpp (same build)

Go to the releases page: [github.com/ggml-org/llama.cpp/releases](https://github.com/ggml-org/llama.cpp/releases)

Find a recent pre-release (tag like \`bXXXXX\`). Download the **Windows CUDA** archive — the name will look something like:

\`\`\`
llama-bXXXXX-bin-win-cuda-cu12.4-x64.zip
\`\`\`

Choose the CUDA version matching your driver. Check your current version with:

\`\`\`powershell
nvidia-smi
\`\`\`

Extract the archive **on both machines** into the same folder, for example:

\`\`\`
C:\\llama\\
\`\`\`

After extraction, the folder should contain:
- \`llama-server.exe\`
- \`rpc-server.exe\` (sometimes named \`ggml-rpc-server.exe\`)
- A set of DLLs: \`ggml-cuda.dll\`, \`ggml-rpc.dll\` and others

> **If \`rpc-server.exe\` is missing** — try a different recent build. As a last resort, build from source with \`-DGGML_RPC=ON -DGGML_CUDA=ON\`.

---

## Step 2. Download the model (PC only)

The model is only needed on the "head" — the laptop doesn't store it.

Recommended: **Unsloth Qwen3.8-27B UD-IQ4_XS** (~14.4 GB). Good balance between quality and size.

Model page: [huggingface.co/unsloth/Qwen3.8-27B-GGUF](https://huggingface.co/unsloth/Qwen3.8-27B-GGUF)

Download the file named \`Qwen3.8-27B-UD-IQ4_XS.gguf\` (or similar). Two options:

**Via browser** — just hit Download on Hugging Face.

**Via CLI** (convenient for large files):

\`\`\`powershell
pip install -U "huggingface_hub[cli]"
hf download unsloth/Qwen3.8-27B-GGUF --include "*UD-IQ4_XS*" --local-dir C:\\models
\`\`\`

The file should end up at, for example:

\`\`\`
C:\\models\\Qwen3.8-27B-UD-IQ4_XS.gguf
\`\`\`

---

## Step 3. Configure the firewall (both machines)

The RPC server listens on a port, and Windows will block it by default. You need to open:

| Port | Where to open | Why |
|------|---------------|-----|
| **50052** | Both machines | RPC link between PC and laptop |
| **8080** | PC only | llama-server (API for Open WebUI) |

**How to open a port in Windows:**

1. Start → "Control Panel" → "System and Security" → "Windows Defender Firewall" → "Advanced settings"
2. Left side: "Inbound Rules" → "New Rule"
3. Type: **Port** → TCP → enter \`50052\`
4. "Allow the connection"
5. Profile: check **Private** (and Domain, if needed)
6. Name the rule, e.g. "llama RPC" → Finish

Repeat for port \`8080\` on the PC.

---

## Step 4. Find the laptop's IP address

On the laptop, open PowerShell and type:

\`\`\`powershell
ipconfig
\`\`\`

Find the "Ethernet adapter" or "Wi-Fi adapter" block and note the **IPv4 address** — it will look like \`192.168.1.x\`. This is your \`LAPTOP-IP\`, needed in the next step.

> Both computers must be on the same subnet (which is typically the case on a home network).

---

## Step 5. Start the Worker (laptop)

Open PowerShell, navigate to the llama.cpp folder, and start the RPC server:

\`\`\`powershell
cd C:\\llama
.\\rpc-server.exe -H 0.0.0.0 -p 50052
\`\`\`

If all is well, you'll see something like:

\`\`\`
Starting RPC server ...
  endpoint       : 0.0.0.0:50052
Devices:
  CUDA0: NVIDIA GeForce RTX 3060 Laptop GPU (6144 MiB, xxxx MiB free)
\`\`\`

**Don't close this window** — the laptop is now sharing its GPU over the network.

> You can limit the VRAM shared:
> \`\`\`powershell
> .\\rpc-server.exe -H 0.0.0.0 -p 50052 -m 5000
> \`\`\`
> The \`-m\` flag takes a value in megabytes.

---

## Step 6. Start the Head (PC)

Now the interesting part. On the PC, in the \`C:\\llama\` folder, run:

\`\`\`powershell
.\\llama-server.exe -m "C:\\models\\Qwen3.8-27B-UD-IQ4_XS.gguf" --rpc 192.168.1.50:50052 -ngl 99 -c 35000 --host 0.0.0.0 --port 8080
\`\`\`

Replace \`192.168.1.50\` with your laptop's actual IP.

### Flag breakdown

| Flag | What it does |
|------|--------------|
| \`-m "path"\` | Path to the model GGUF file |
| \`--rpc IP:port\` | Worker address (laptop) |
| \`-ngl 99\` | Offload maximum layers to GPU (local + remote) |
| \`-c 35000\` | Context size (tokens). Can be 4096, 8192, 16384 — as needed |
| \`--host 0.0.0.0\` | Accept connections from any address |
| \`--port 8080\` | HTTP API port |

### How to tell everything loaded

In the startup logs, look for:
- \`CUDA0\` — your local card (5070 Ti)
- \`RPC0\` — the remote card (laptop)

If \`RPC0\` is present — llama.cpp sees both cards and will distribute layers across available VRAM on its own.

---

## Step 7. Connect Open WebUI

1. Open Open WebUI (usually at \`http://localhost:3000\`).
2. Go to **Settings → Connections** (or Admin → Connections).
3. Add a new connection or modify an existing one:
   - Name: \`llama.cpp\`
   - API URL: \`http://localhost:8080\`
   - API Key: leave empty (or \`ollama\` — llama-server doesn't check)

llama-server serves an **OpenAI-compatible** API, so Open WebUI works with it out of the box.

> You can keep Ollama for small models and run llama-server alongside for large ones.

---

## Step 8. Verify

### Is the Worker alive?
The laptop window (rpc-server) should show no errors. Activity should appear during text generation.

### Are both cards in use?
Open \`nvidia-smi\` on both the PC and the laptop. GPU utilization should rise **on both machines** during generation.

\`\`\`powershell
nvidia-smi
\`\`\`

### Is generation working?
Send any request in Open WebUI. If a response comes back — everything works.

### Model doesn't fit?

If you get an out-of-memory error on load:
- Reduce context: \`-c 4096\`
- Use a lighter quantization (IQ3_XS, Q4_K_S)
- Specify explicit split: \`--tensor-split 0.75,0.25\` (75% on 5070 Ti, 25% on 3060)

---

## Useful flags

\`\`\`powershell
# Explicit VRAM split between cards (fractions)
--tensor-split 0.75,0.25

# Layer-based split mode
--split-mode layer

# Disable warmup — sometimes helps with weird errors
--no-warmup

# Multiple parallel requests
-np 2
\`\`\`

---

## Common issues and fixes

| Symptom | What to check |
|---------|---------------|
| Worker won't connect, timeout | Firewall open? Correct IP? Same subnet? \`rpc-server\` running? |
| Version incompatibility error | Download the **same** zip for both machines |
| Model loads only on local GPU | Is \`--rpc\` specified? Is the worker running and reachable? |
| Very slow | Normal over network. Try gigabit Ethernet instead of Wi-Fi |
| \`rpc-server\` crashes | Try a different build, update NVIDIA drivers |
| No \`rpc-server.exe\` in archive | Try a different release or build from source |

---

## Pre-flight checklist

- [ ] Same llama.cpp build on PC and laptop
- [ ] \`rpc-server.exe -H 0.0.0.0 -p 50052\` running on the laptop
- [ ] Firewall allows port 50052 on both machines (and 8080 on PC)
- [ ] \`llama-server\` running on PC with \`--rpc LAPTOP-IP:50052\`
- [ ] GGUF model on the PC
- [ ] Open WebUI pointing at \`http://localhost:8080\`
- [ ] \`nvidia-smi\` shows utilization on both cards during generation

---

## Links

- llama.cpp releases: [github.com/ggml-org/llama.cpp/releases](https://github.com/ggml-org/llama.cpp/releases)
- Qwen3.8 27B model: [huggingface.co/unsloth/Qwen3.8-27B-GGUF](https://huggingface.co/unsloth/Qwen3.8-27B-GGUF)
- RPC documentation: [github.com/ggml-org/llama.cpp — tools/rpc/README](https://github.com/ggml-org/llama.cpp/blob/master/tools/rpc/README.md)

---

*Updated: November 12, 2026. For Windows 10/11 + NVIDIA CUDA.*
`,
  },
};
