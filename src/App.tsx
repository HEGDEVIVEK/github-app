import { useState } from "react";
import "./App.css";

import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Alert from '@mui/material/Alert';

interface GitHubUser {
  avatar_url: string;
  login: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

function App() {
  const [name, setName] = useState("");
  const [userData, setUserData] = useState<GitHubUser | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    const username = name.trim();
    if (!username) return;

    const res = await fetch(`https://api.github.com/users/${username}`);

    if (res.status === 404) {
      setUserData(null);
        setHasSearched(true);
      return;
    }

    const data = await res.json();
    setUserData(data);
  };

  return (
    <>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
        <TextField
          label="GitHub username"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          size="small"
        />

        <Button variant="contained" onClick={handleSearch}>
          Search
        </Button>
      </Stack>

      {userData ? (
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={userData.avatar_url}
            title={userData.login}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {userData.name || userData.login}
            </Typography>

            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {userData.bio || "No bio available."}
            </Typography>

            <Typography variant="body2" sx={{ mt: 1 }}>
              Username: {userData.login} <br />
              Public Repos: {userData.public_repos} <br />
              Followers: {userData.followers}
            </Typography>
          </CardContent>

          <CardActions>
            <Button size="small" href={userData.html_url} target="_blank">
              Open Profile
            </Button>
          </CardActions>
        </Card>
      ) : (
        hasSearched && (
          <Alert severity="warning" onClose={() => {setHasSearched(false);}}>
            This Alert displays the default close icon.
          </Alert>
        )
      )}
    </>
  );
}

export default App;
