
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  Settings, 
  Users, 
  Share,
  MessageSquare,
  FileText
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VideoInterviewRoomProps {
  interviewId: string;
  candidateName: string;
  position: string;
  onEndInterview?: () => void;
}

const VideoInterviewRoom = ({ 
  interviewId, 
  candidateName, 
  position, 
  onEndInterview 
}: VideoInterviewRoomProps) => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'failed'>('connecting');
  const [participants, setParticipants] = useState<string[]>([candidateName]);
  const [showChat, setShowChat] = useState(false);
  const [notes, setNotes] = useState("");
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate connection process
    const timer = setTimeout(() => {
      setIsConnected(true);
      setConnectionStatus('connected');
      toast({
        title: "Connected",
        description: "Video interview session started successfully",
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    // Initialize local video stream
    const initializeVideo = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: true 
        });
        
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing media devices:', error);
        toast({
          title: "Camera Access",
          description: "Unable to access camera and microphone",
          variant: "destructive",
        });
      }
    };

    initializeVideo();

    return () => {
      // Cleanup video stream
      if (localVideoRef.current?.srcObject) {
        const stream = localVideoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !isVideoOn;
      }
    }
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !isAudioOn;
      }
    }
  };

  const endInterview = () => {
    // Stop all media tracks
    if (localVideoRef.current?.srcObject) {
      const stream = localVideoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    
    toast({
      title: "Interview Ended",
      description: "Video interview session has been terminated",
    });
    
    onEndInterview?.();
  };

  const shareScreen = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      toast({
        title: "Screen Sharing",
        description: "Screen sharing started",
      });
      
      // In a real implementation, you would replace the video stream
      stream.getVideoTracks()[0].onended = () => {
        toast({
          title: "Screen Sharing",
          description: "Screen sharing stopped",
        });
      };
    } catch (error) {
      toast({
        title: "Screen Share Failed",
        description: "Unable to start screen sharing",
        variant: "destructive",
      });
    }
  };

  if (connectionStatus === 'connecting') {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-2">Connecting to Interview</h3>
          <p className="text-gray-600">Setting up your video interview with {candidateName}...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Interview Header */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">{candidateName}</CardTitle>
              <p className="text-sm text-gray-600">{position} - Interview Session</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-green-50 text-green-700">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Live
              </Badge>
              <Badge variant="outline">
                <Users className="h-3 w-3 mr-1" />
                {participants.length} participants
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Video Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Video Area */}
        <div className="lg:col-span-2 space-y-4">
          {/* Remote Video (Candidate) */}
          <Card className="relative overflow-hidden">
            <div className="aspect-video bg-gray-900 relative">
              <video
                ref={remoteVideoRef}
                className="w-full h-full object-cover"
                poster="/placeholder.svg"
              />
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded text-sm">
                {candidateName}
              </div>
              {!isConnected && (
                <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Waiting for candidate to join...</p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Local Video (Self) */}
          <Card className="relative overflow-hidden">
            <div className="aspect-video bg-gray-900 relative">
              <video
                ref={localVideoRef}
                className="w-full h-full object-cover"
                autoPlay
                muted
              />
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded text-sm">
                You (Interviewer)
              </div>
              {!isVideoOn && (
                <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                  <VideoOff className="h-12 w-12 text-gray-400" />
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Side Panel */}
        <div className="space-y-4">
          {/* Interview Notes */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <FileText className="h-4 w-4" />
                Interview Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add your interview notes here..."
                className="w-full h-32 p-3 border rounded-md resize-none text-sm"
              />
            </CardContent>
          </Card>

          {/* Chat Panel */}
          {showChat && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <MessageSquare className="h-4 w-4" />
                  Chat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-3 h-32 overflow-y-auto border rounded p-2">
                  <div className="text-xs text-gray-500">
                    Chat is ready. Send messages to communicate with the candidate.
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-1 border rounded text-sm"
                  />
                  <Button size="sm">Send</Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Control Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant={isVideoOn ? "default" : "destructive"}
                size="sm"
                onClick={toggleVideo}
              >
                {isVideoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              </Button>
              
              <Button
                variant={isAudioOn ? "default" : "destructive"}
                size="sm"
                onClick={toggleAudio}
              >
                {isAudioOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              </Button>

              <Button variant="outline" size="sm" onClick={shareScreen}>
                <Share className="h-4 w-4" />
              </Button>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowChat(!showChat)}
              >
                <MessageSquare className="h-4 w-4" />
              </Button>

              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>

            <Button variant="destructive" onClick={endInterview}>
              <PhoneOff className="h-4 w-4 mr-2" />
              End Interview
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VideoInterviewRoom;
