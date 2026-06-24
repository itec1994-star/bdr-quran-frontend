# read which app need update from user
echo "Which app do you want to update?"
echo "1. admin"
echo "2. app"

# read input from user
read -p "Enter your choice (please enter the name of app): " choice

git pull && yarn && yarn workspace $choice build

# check if pwd includes gr
if [[ $PWD == *"gr"* ]]; then
	pm2 start ecosystem.gr.config.js
# else if pwd includes dev
elif 
[[ $PWD == *"dev"* ]]; then
	pm2 start ecosystem.dev.config.js
else
	pm2 start ecosystem.config.js
fi