from pathlib import Path

from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    # Логотип подключается, только если такой файл есть (без лишних 404).
    names = ["bastion-logo.png", "bastion.png", "Bastion.png", "bastion.jpg",
             "Bastion.jpg", "шрифт bastion.jpg", "шрифт bastion.png"]
    folder = Path(app.static_folder) / "images"
    logo = next((n for n in names if (folder / n).is_file()), None)
    return render_template("story.html", logo=logo)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
