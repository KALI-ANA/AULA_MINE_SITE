from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template("index.html")

@app.route('/coisas_preferidas')
def coisas_preferidas():
    return render_template("coisas_preferidas.html")

@app.route('/curiosidades')
def curiosidades():
    return render_template("curiosidades.html")

# Esse bloco só roda localmente
if __name__ == "__main__":
    app.run()
