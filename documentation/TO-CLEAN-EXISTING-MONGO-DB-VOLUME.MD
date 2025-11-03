# 1. Stop everything
docker-compose down

# 2. Remove the volume (⚠️ This deletes all MongoDB data)
docker volume rm microservices_mongo_data
# Or if that doesn't work:
docker volume ls
# Find your volume name and remove it:
docker volume rm <volume_name>

docker volume rm backend_mongo_data




# 3. Start fresh
docker-compose up -d

# 4. Check status
docker-compose ps

# 5. Check logs
docker logs mongo -f