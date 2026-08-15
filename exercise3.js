async function testWrongUrl() {
  try {
    const res = await fetch(
      "https://this-is-a-wrong-url-example.com"
    );

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log("Wrong URL catch:", error.message);
  }
}

async function test404() {
  try {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/posts/999999"
    );

    console.log("res.ok:", res.ok);
    console.log("status:", res.status);

    if (!res.ok) {
      throw new Error(`HTTP error: ${res.status}`);
    }

    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log("404 catch:", error.message);
  }
}

testWrongUrl();
test404();