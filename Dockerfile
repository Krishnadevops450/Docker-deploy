# --- STAGE 1: Builder ---
FROM python:3-alpine AS stage1
WORKDIR /usr/src/app/

# Install gcc and dev tools so psutil can build
RUN apk add --no-cache gcc musl-dev python3-dev linux-headers

COPY requirements.txt .
RUN pip install --prefix=/install --no-cache-dir -r requirements.txt

# --- STAGE 2: Runtime ---
FROM python:3-alpine
WORKDIR /usr/src/app/
# Copy installed dependencies (gcc stays behind in stage1!)
COPY --from=stage1 /install /usr/local
COPY . .
CMD ["python", "app.py"]
