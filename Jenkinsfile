pipeline {

    agent any

    environment {

        IMAGE = "YOUR_DOCKERHUB_USERNAME/shivamtech:latest"

    }

    stages {

        stage('Checkout') {

            steps {

                git branch: 'main',
                url: 'https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git'

            }

        }

        stage('Build Docker Image') {

            steps {

                sh 'docker build -t $IMAGE .'

            }

        }

        stage('Push Image') {

            steps {

                withCredentials([usernamePassword(
                        credentialsId: 'dockerhub',
                        usernameVariable: 'USER',
                        passwordVariable: 'PASS'
                )]) {

                    sh '''

                    echo $PASS | docker login -u $USER --password-stdin

                    docker push $IMAGE

                    '''

                }

            }

        }

        stage('Deploy Kubernetes') {

            steps {

                sh 'kubectl apply -f k8s-deployment.yaml'

                sh 'kubectl apply -f k8s-service.yaml'

            }

        }

    }

    post {

        success {

            echo "Deployment Successful"

        }

        failure {

            echo "Deployment Failed"

        }

    }

}