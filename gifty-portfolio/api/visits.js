export default async function handler(req, res) {
  const universeId = "1783358098";

  try {
    const response = await fetch(
      `https://games.roblox.com/v1/games?universeIds=${universeId}`
    );
    const data = await response.json();

    const visits = data.data[0].visits;

    res.status(200).json({ visits });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch visits" });
  }
}
