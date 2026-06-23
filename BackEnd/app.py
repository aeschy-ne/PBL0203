from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd


app = Flask(__name__)

CORS(app)


# membaca dataset kaggle
df = pd.read_csv("student.csv")


@app.route("/")
def home():
    return "Backend Student Performance aktif"


# tampilkan semua data
@app.route("/students")
def students():

    data = df.to_dict(
        orient="records"
    )

    return jsonify(data)



# statistik
@app.route("/stats")
def stats():

    result = {

        "jumlah_data":
        len(df),

        "rata_rata_nilai":
        float(df["G3"].mean())

    }


    return jsonify(result)



if __name__=="__main__":

    app.run(
        port=5000,
        debug=True
    )