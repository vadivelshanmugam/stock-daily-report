FROM n8nio/n8n:latest

# Set timezone for Indian markets
ENV TZ=Asia/Kolkata

# Create directory for data persistence
RUN mkdir -p /home/node/.n8n

# Set proper permissions
RUN chown -R node:node /home/node/.n8n

# Switch to node user
USER node

# Expose port
EXPOSE 5678

# Health check for Railway
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD curl -f http://localhost:5678/healthz || exit 1

# Start n8n
CMD ["n8n", "start"]
