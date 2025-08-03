tag=1

echo "=== metrics ==="
npm run build
image_name="josephpol210/m-exp-v1-only-settimeout-client-gcp"
docker build . --file Dockerfile --platform linux/amd64 --tag $image_name:$tag
docker push $image_name:$tag
