

ONCE YOU DONE BASIC DOCKERFILE AND DOCKERCOMPOSE SETUP, 

THEN OPEN WINDOWS TERMINAL 
GO TO(OPEN) THE OUTER FILE FOLDER , 


TERMINAL BASICS 
//TO KNOW THE CURRENT PATH : PWD 

// LS ---> TO KNOW THE FILES(ALSO THE FOLDER) ON IT ()

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d-----        27-10-2025     12:54                documentation
d-----        23-10-2025     00:12                user-service
-a----        27-10-2025     12:49           1588 docker-compose.yml


I NEED TO RUN DOCKER COMPOSE  
//IMP -> WE DELETED PACKAGE-LOCK JSON 

1) docker-compose up -d (d helps to run foreground activities)


/READ THE USERSERVICE DOCUMENTATION 


// UP VS BUILD 


ONCE UP AND MAKE CHANGES ON THE CODE, 
RUN THE BUILD  
docker-compoe up --build

//IMPORTANT TO CONSIDER 
//ONCE WE START WITH DOCKER, NO NEED OF RUNNING ON TERMINAL LOCALLY IN VS CODE 


//DELETE VOLUME 

ONCE DELETE VOLUME IT CAN BE RECREATED 

DOCKER VOLUME LS 
TO SEE HOW MUCH VOLUME IN OUR SYSTEM HAS 

docker volume rm nodejs-micrservices-mongo-data
rm will remove the volume 
...agian now start with docker-compose up -d



// YOU CAN SEE THE LOGS OF USER-SERVICE ON THE DOCKER DESKTOP  OF USER-SERVICE 

