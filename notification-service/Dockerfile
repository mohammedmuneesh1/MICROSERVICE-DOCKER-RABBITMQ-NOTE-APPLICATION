# consider it as a recipe on creating the container for user-service 
#DOCKERFILE TELLS YOU TO PACKAGE ONE SERVICE TO AN IMAGE, DOCKER COMPOSE TELL HOW YOU CAN RUN MULTIPLE SERVICES TOGETHER 

# 1. Use official Node.js image
FROM node:18

# 2. Set working directory inside container
WORKDIR /app

# 3. Copy package.json first (for better caching)
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy the rest of the app files
COPY . .


#------------------------- IF THE FILE IN TYPESCRIPT START -------------------------

# 1. Build the TypeScript project
# RUN npm run build

# 2. Expose your app port
# EXPOSE 3001

# 3. Start the app using the built JS files
# CMD ["node", "dist/index.js"]

#-------------------------  IF THE FILE IN TYPESCRIPT END  -------------------------


# 6. Expose the port your app runs on
EXPOSE 3003

# 7. Start the app
CMD ["node", "index.js"]

# IF ITS TYPESCRIPT 
#THEN 
# Start the app using the built JS files
#CMD ["node", "dist/index.js"]


#8 delete node_modules and then package-lock.json before runining on docker 