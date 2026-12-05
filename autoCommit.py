import os, sys

cmdStream = os.popen("git add .")

print(cmdStream)

commitName = input("pls put desc of commit")
cmdStream = os.popen(f"git commit -m {commitName}")

print(cmdStream)

cmdStream = os.popen("git push")

print(cmdStream)

sys.exit()
