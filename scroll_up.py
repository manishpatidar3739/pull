import time
import ctypes

cg = ctypes.CDLL('/System/Library/Frameworks/CoreGraphics.framework/CoreGraphics')

class CGPoint(ctypes.Structure):
    _fields_ = [("x", ctypes.c_double), ("y", ctypes.c_double)]

cg.CGEventCreateMouseEvent.restype = ctypes.c_void_p
cg.CGEventCreateMouseEvent.argtypes = [ctypes.c_void_p, ctypes.c_uint32, CGPoint, ctypes.c_uint32]
cg.CGEventPost.argtypes = [ctypes.c_uint32, ctypes.c_void_p]

import os
os.system("osascript -e 'tell application \"Simulator\" to activate'")
time.sleep(0.5)

start_pos = CGPoint(1450, 300)
end_pos = CGPoint(1450, 700)

cg.CGEventPost(1, cg.CGEventCreateMouseEvent(None, 5, start_pos, 0))
time.sleep(0.1)
cg.CGEventPost(1, cg.CGEventCreateMouseEvent(None, 1, start_pos, 0))
time.sleep(0.1)

steps = 20
for i in range(steps + 1):
    current_y = start_pos.y + ((end_pos.y - start_pos.y) * i / steps)
    drag_pos = CGPoint(1450, current_y)
    cg.CGEventPost(1, cg.CGEventCreateMouseEvent(None, 6, drag_pos, 0))
    time.sleep(0.01)

cg.CGEventPost(1, cg.CGEventCreateMouseEvent(None, 2, end_pos, 0))
time.sleep(0.5)

print("Drag scroll up gesture sent successfully")
