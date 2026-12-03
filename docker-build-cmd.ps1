# Check if .env file exists
if (-not (Test-Path .env)) {
  Write-Error "Error: .env file not found."
  exit 1
}

# Read the .env file and load each line as environment variables
$envVars = @{} # Use a hashtable for easier access

Get-Content .env | ForEach-Object {
  if ($_ -match "^\s*([A-Za-z0-9_]+)=(.*)\s*$") {
      $envVars[$matches[1]] = $matches[2]
  }
}

# Initialize the docker build command as an array
$dockerCmdArray = @("docker", "build")

# Add the image name and tag
$imageName = "ssw-website"
$dockerCmdArray += "-t", "$imageName"

# Values the Dockerfile declares as ARG. Only public values belong here: build args are recorded in the image.
$validPrefixes = @("NEXT_PUBLIC_", "SITE_URL")

foreach ($key in $envVars.Keys) {
  foreach ($prefix in $validPrefixes) {
      if ($key.StartsWith($prefix)) {
          $dockerCmdArray += "--build-arg", "$key=$($envVars[$key])"
      }
  }
}

# Secrets the Dockerfile reads from BuildKit secret mounts. They are set as environment variables in this
# PowerShell session, so paste the generated command into the same session.
$secretKeys = @("TINA_TOKEN", "TINA_SEARCH_TOKEN", "YOUTUBE_PRIVATE_KEY")

foreach ($key in $secretKeys) {
  if (-not $envVars.ContainsKey($key)) {
      Write-Error "Error: $key not found in .env."
      exit 1
  }
  Set-Item -Path "Env:$key" -Value $envVars[$key]
  $dockerCmdArray += "--secret", "id=$key,env=$key"
}

# Add the docker build context (assuming current directory is the context)
$dockerCmdArray += "."

# Join the array with spaces and newlines for output
$dockerCmd = $dockerCmdArray -join "`n"

# Output the final command
Write-Host "Generated Docker build command:"
Write-Host $dockerCmd

# Join the array with spaces for clipboard
$dockerCmdClipboard = $dockerCmdArray -join " "

# Copy the command to the clipboard
$dockerCmdClipboard | Set-Clipboard

Write-Host "Docker build command copied to clipboard."
