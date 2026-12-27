FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates curl git python3 python3-pip nodejs npm \
    build-essential sudo procps net-tools && rm -rf /var/lib/apt/lists/*
RUN useradd -m -s /bin/bash agent && echo "agent ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers
WORKDIR /workspace
USER agent
EXPOSE 3000 5173 8080 8000
CMD ["sleep", "infinity"]
