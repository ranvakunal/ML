from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel  # STRUCTURE DEFINE AND VALIDATION
import joblib

#STORE - QUESTION:STR ,ANSWER , APPROVE, SALARY //STRUCTURE 

app=FastAPI() #INITIALIZATION OF FASTAPI CLASS - TO USE CLASS METHOD

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load("linearmodel.pkl")  #JOBLIB LIBRARY USED FOR SAVE AND LOAD ML MODELS
                                        #WE DON'T WANT TO TRAIN MODEL EVERYTIME

class datascience(BaseModel):           #PYDANTIC TO VALIDATE INCOOMING DATA AUTOMATICALLY
    StudyHours:float

#end point - testing(uvicorn working or not)

@app.get("/")
def testing():
    return {
        "message" : "server is running"
    }

# DATA INSERT POST
# VARIABLE=A=5 VS  OBJECT=X=[]  class with a object
#study hours=input --> marks=output

@app.post("/insert")
def datainsert(x:datascience):      #X=PARAMETER THAT RECEIVING INCOMING DATA
    
    marks = model.predict([[x.StudyHours]])

    return {

        "Your marks is" : float(marks[0])
    }