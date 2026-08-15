async function getUsers() {
  try {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!res.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await res.json();

    const firstTwo = users.slice(0, 2);

    const details = await Promise.all(
      firstTwo.map(async (user) => {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${user.id}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch user details");
        }

        return await res.json();
      })
    );

    console.log(details);
  } catch (error) {
    console.error(error.message);
  }
}

getUsers();