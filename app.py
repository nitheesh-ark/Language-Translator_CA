from flask import Flask, render_template, request, jsonify
from deep_translator import GoogleTranslator

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/translate", methods=["POST"])
def translate():

    try:
        data = request.get_json()

        text = data.get("text", "").strip()
        source = data.get("source", "auto")
        target = data.get("target", "en")

        if text == "":
            return jsonify({
                "success": False,
                "message": "Please enter some text."
            }), 400

        translated = GoogleTranslator(
            source=source,
            target=target
        ).translate(text)

        return jsonify({
            "success": True,
            "translated": translated
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)