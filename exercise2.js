async function getPost() {
  try {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1"
    );

    if (!res.ok) {
      throw new Error("Failed to fetch post");
    }

    const data = await res.json();

    console.log(data);
  } catch (error) {
    console.error(error.message);
  }
}

getPost();